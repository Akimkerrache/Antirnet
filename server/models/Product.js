const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    images: {
      type: [String],
      required: true,
      validate: [arrayLimit, "Vous devez ajouter entre 1 et 5 images"],
    },
    title: String,
    description: [
      {
        title: String,
        content: String,
      },
    ],
    category: { type: mongoose.Schema.Types.ObjectId, ref: "category" },
    brand: String,
    price: Number,
    salePrice: Number,
    purchasePrice: { type: Number, default: 0 }, // ← NEW: prix d'achat
    totalStock: Number,
    averageReview: Number,
    promoType: {
      type: String,
      enum: ["normal", "promoted", "todays_deal", "best_sales"],
      default: "",
    },
  },
  { timestamps: true },
);

function arrayLimit(val) {
  return val.length >= 1 && val.length <= 5;
}

module.exports = mongoose.model("Product", ProductSchema);
