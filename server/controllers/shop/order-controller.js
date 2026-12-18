const paypal = require("../../helpers/paypal");
const Order = require("../../models/Order");
const Cart = require("../../models/Cart");
const Product = require("../../models/Product");
const {
  sendOrderCreatedNotification,
} = require("../../services/email-notifications");

const createOrder = async (req, res) => {
  try {
    let orderData = { ...req.body };

    // === QUICK ORDER (guest) ===
    if (orderData.isQuickOrder) {
      const Product = require("../../models/Product");
      const product = await Product.findById(orderData.productId);

      if (!product) {
        return res
          .status(404)
          .json({ success: false, message: "Produit non trouvé" });
      }

      const price = (product.salePrice || product.price || 0).toString();

      orderData = {
        clientId: orderData.clientId || null, // can be null for guests
        isQuickOrder: true,
        sellerId: orderData.sellerId || null, // ← added for staff
        cartItems: [
          {
            productId: product._id.toString(),
            title: product.title,
            image: product.images?.[0] || "",
            price: price,
            quantity: Number(orderData.quantity) || 1,
          },
        ],
        addressInfo: {
          addressId: "---",
          fullName: orderData.fullName || "---",
          address: "---",
          wilaya: orderData.wilaya,
          commune: orderData.commune,
          postalCode: "---",
          phone: orderData.phone,
          notes: orderData.note || orderData.notes || "",
        },
        deliveryType: orderData.deliveryType,
        totalAmount: Number(orderData.totalAmount),
        orderStatus: orderData.orderStatus || "pending", // ← respect staff choice
        paymentMethod: "COD",
        paymentStatus: orderData.paymentStatus,
        followUp: {
          calls: "Non contacté",
          notes: "A contacter maintenant",
        },
      };
    }
    // === STAFF / IN-STORE ORDER ===
    else if (orderData.sellerId) {
      orderData.orderStatus = orderData.orderStatus || "delivered"; // default for staff
    }

    if (req.user?.role === "client") {
      orderData.customerEmail = req.user.email;
    }

    const newOrder = await Order.create(orderData);

    try {
      await sendOrderCreatedNotification(newOrder);
      console.info(`Order notification sent for ${newOrder._id}`);
    } catch (error) {
      console.error(
        `Order notification failed for ${newOrder._id}:`,
        error.message,
      );
    }

    res.status(201).json({
      success: true,
      message: "Commande créée avec succès",
      data: newOrder,
    });
  } catch (error) {
    console.error("Create Order Error:", error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

const capturePayment = async (req, res) => {
  try {
    const { paymentId, payerId, orderId } = req.body;

    let order = await Order.findOne({
      _id: orderId,
      userId: req.user.role === "client" ? req.user.id : { $exists: true },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order can not be found",
      });
    }

    order.paymentStatus = "paid";
    order.orderStatus = "confirmed";
    order.paymentId = paymentId;
    order.payerId = payerId;

    for (let item of order.cartItems) {
      let product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Not enough stock for this product ${product.title}`,
        });
      }

      product.totalStock -= item.quantity;

      await product.save();
    }

    const getCartId = order.cartId;
    await Cart.findByIdAndDelete(getCartId);

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order confirmed",
      data: order,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};

const getAllOrdersByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId });

    if (!orders.length) {
      return res.status(404).json({
        success: false,
        message: "No orders found!",
      });
    }

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};

const getOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findOne({
      _id: id,
      userId: req.user.role === "client" ? req.user.id : { $exists: true },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found!",
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured!",
    });
  }
};

module.exports = {
  createOrder,
  capturePayment,
  getAllOrdersByUser,
  getOrderDetails,
};
