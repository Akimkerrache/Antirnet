const Order = require("../../models/Order");

// Get manager personal stats (daily/weekly/monthly)
const getManagerStats = async (req, res) => {
  try {
    const managerId = req.user.id; // from auth middleware
    const { period = "daily", date = new Date() } = req.query; // date = YYYY-MM-DD

    const startDate = new Date(date);
    let endDate = new Date(date);
    let groupBy;

    if (period === "daily") {
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(23, 59, 59, 999);
      groupBy = { $dateToString: { format: "%Y-%m-%d", date: "$orderDate" } };
    } else if (period === "weekly") {
      const day = startDate.getDay();
      startDate.setDate(startDate.getDate() - day);
      endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 6);
      groupBy = { $dateToString: { format: "%Y-%m-%d", date: "$orderDate" } };
    } else if (period === "monthly") {
      startDate.setDate(1);
      endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);
      groupBy = { $dateToString: { format: "%Y-%m-%d", date: "$orderDate" } };
    }

    // 1. Fetch Global Status Counts (No managerId filter)
    const [totalPending, totalInProcess, totalShipping, totalRejected] =
      await Promise.all([
        Order.countDocuments({ orderStatus: "pending" }),
        Order.countDocuments({ orderStatus: "inProcess" }),
        Order.countDocuments({ orderStatus: "inShipping" }),
        Order.countDocuments({ orderStatus: "rejected" }),
      ]);

    // 2. Fetch Manager Performance Stats
    const stats = await Order.aggregate([
      {
        $match: {
          sellerId: managerId,
          orderStatus: "delivered",
          orderDate: { $gte: startDate, $lte: endDate },
        },
      },
      { $unwind: "$cartItems" },
      {
        $group: {
          _id: groupBy,
          unitsSold: { $sum: "$cartItems.quantity" },
          revenue: {
            $sum: {
              $multiply: [
                { $toDouble: "$cartItems.price" },
                "$cartItems.quantity",
              ],
            },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const totalUnits = stats.reduce((sum, day) => sum + day.unitsSold, 0);
    const totalRevenue = stats.reduce((sum, day) => sum + day.revenue, 0);
    const bonus = totalUnits * 200;

    res.status(200).json({
      success: true,
      stats: {
        period,
        totalUnits,
        totalRevenue: Math.round(totalRevenue),
        bonus,
        data: stats.map((item) => ({
          date: item._id,
          unitsSold: item.unitsSold,
          revenue: Math.round(item.revenue),
        })),
        totalPendingOrders: totalPending,
        totalInProcess: totalInProcess,
        totalShipping: totalShipping,
        totalRejected: totalRejected,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

// Get only non-delivered orders for the manager
const getOrdersForManager = async (req, res) => {
  try {
    const orders = await Order.find({
      orderStatus: { $ne: "delivered" },
      paymentStatus: { $ne: "paid" },
    }).sort({ orderDate: -1 });

    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

module.exports = { getManagerStats, getOrdersForManager };
