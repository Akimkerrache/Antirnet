const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    clientId: { type: String, default: null }, // client id
    customerEmail: String,
    sellerId: { type: String, default: null }, // for logged in manager or admin
    cartItems: [
      {
        productId: String,
        title: String,
        image: String,
        price: String,
        quantity: Number,
      },
    ],

    addressInfo: {
      addressId: { type: String, default: "---" },
      fullName: String,
      wilaya: String,
      commune: String,
      address: { type: String, default: "---" },
      postalCode: { type: String, default: "---" },
      phone: String,
      note: { type: String, default: "" },
    },
    deliveryType: String,
    orderStatus: { type: String, default: "pending" },
    paymentMethod: String,
    paymentStatus: String,
    totalAmount: Number,
    orderDate: { type: Date, default: Date.now },
    orderUpdateDate: { type: Date, default: Date.now },
    paymentId: String,
    payerId: String,
    isQuickOrder: { type: Boolean, default: false },
    followUp: {
      calls: {
        type: String,
        enum: [
          "Non contacté",
          "Premier appel",
          "Deuxième appel",
          "Troisième appel",
          "Appel de suivi",
        ],
        default: "Non contacté",
      },
      notes: {
        type: String,
        enum: [
          "A contacter maintenant",
          "N'as pas répondu",
          "Répondu et confirmé",
          "Répondu et refusé",
          "A demandé plus d'infos",
          "Rappellera plus tard",
          "Livraison confirmée",
        ],
        default: "A contacter maintenant",
      },
    },
  },

  { timestamps: true },
);

module.exports = mongoose.model("Order", OrderSchema);
