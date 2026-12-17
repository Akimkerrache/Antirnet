const Order = require("../../models/Order");
const Product = require("../../models/Product");

const getAllOrdersOfAllUsers = async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ orderDate: -1 });
    res.status(200).json({ success: true, data: orders });
  } catch (e) {
    console.log(e);
    res
      .status(500)
      .json({ success: false, message: "Une erreur est survenue !" });
  }
};

const getOrderDetailsForAdmin = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order)
      return res
        .status(404)
        .json({ success: false, message: "Commande non trouvée !" });
    res.status(200).json({ success: true, data: order });
  } catch (e) {
    console.log(e);
    res
      .status(500)
      .json({ success: false, message: "Une erreur est survenue !" });
  }
};

const updateOrderStatuses = async (req, res) => {
  try {
    const { orderStatus, paymentStatus, followUp } = req.body;
    console.log("Received updateOrderStatuses request with data:", {
      orderStatus,
      paymentStatus,
      followUp,
    });

    // Base update data
    const updateData = {
      orderStatus,
      paymentStatus,
      orderUpdateDate: Date.now(),
    };

    // === HANDLE FOLLOW-UP (now single strings, not arrays) ===
    if (followUp) {
      updateData.followUp = {}; // initialize if not exists

      if (followUp.calls !== undefined) {
        updateData.followUp.calls = followUp.calls; // single string
      }

      if (followUp.notes !== undefined) {
        updateData.followUp.notes = followUp.notes; // single string
      }
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }, // return the updated document
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Commande non trouvée !",
      });
    }

    res.status(200).json({
      success: true,
      message: "Statut de la commande mis à jour avec succès !",
      data: order,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      success: false,
      message: "Une erreur est survenue !",
    });
  }
};

// ====================== TOP 5 BEST SELLING PRODUCTS ======================
const getTopSellingProducts = async (req, res) => {
  try {
    const topSelling = await Order.aggregate([
      { $match: { orderStatus: "delivered" } },
      { $unwind: "$cartItems" },

      {
        $group: {
          _id: "$cartItems.productId", // this is String
          totalUnits: { $sum: "$cartItems.quantity" },
          totalRevenue: {
            $sum: {
              $multiply: [
                { $toDouble: "$cartItems.price" },
                "$cartItems.quantity",
              ],
            },
          },
        },
      },

      // Convert string productId to ObjectId for lookup
      {
        $lookup: {
          from: "products",
          let: { productIdStr: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ["$_id", { $toObjectId: "$$productIdStr" }] },
              },
            },
          ],
          as: "product",
        },
      },
      { $unwind: "$product" },

      {
        $project: {
          _id: 0,
          name: "$product.title",
          unitsSold: "$totalUnits",
          revenue: { $round: ["$totalRevenue", 0] },
        },
      },

      { $sort: { unitsSold: -1 } },
      { $limit: 5 },
    ]);

    // console.log("✅ Top Selling Products Server Response ", topSelling);

    res.status(200).json({ success: true, data: topSelling });
  } catch (error) {
    console.error("getTopSellingProducts Error:", error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

// ====================== TOP 5 MOST PROFITABLE PRODUCTS ======================
const getTopEarningProducts = async (req, res) => {
  try {
    const topEarning = await Order.aggregate([
      { $match: { orderStatus: "delivered" } },
      { $unwind: "$cartItems" },

      {
        $group: {
          _id: "$cartItems.productId",
          totalUnits: { $sum: "$cartItems.quantity" },
          totalRevenue: {
            $sum: {
              $multiply: [
                { $toDouble: "$cartItems.price" },
                "$cartItems.quantity",
              ],
            },
          },
        },
      },

      // Convert string productId to ObjectId for lookup
      {
        $lookup: {
          from: "products",
          let: { productIdStr: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ["$_id", { $toObjectId: "$$productIdStr" }] },
              },
            },
          ],
          as: "product",
        },
      },
      { $unwind: "$product" },

      {
        $project: {
          _id: 0,
          name: "$product.title",
          unitsSold: "$totalUnits",
          revenue: { $round: ["$totalRevenue", 0] },
          profit: {
            $round: [
              {
                $subtract: [
                  "$totalRevenue",
                  { $multiply: ["$totalUnits", "$product.purchasePrice"] },
                ],
              },
              0,
            ],
          },
        },
      },

      { $sort: { profit: -1 } },
      { $limit: 5 },
    ]);

    // console.log("✅ Top Earning Products Server Response ", topEarning);

    res.status(200).json({ success: true, data: topEarning });
  } catch (error) {
    console.error("getTopEarningProducts Error:", error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

module.exports = {
  getAllOrdersOfAllUsers,
  getOrderDetailsForAdmin,
  updateOrderStatuses,
  getTopSellingProducts,
  getTopEarningProducts,
};
