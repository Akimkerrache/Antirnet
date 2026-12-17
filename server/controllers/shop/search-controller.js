const Product = require("../../models/Product");
const mongoose = require("mongoose");

const searchProducts = async (req, res) => {
  try {
    const keywordValue = req.query.keyword ?? req.params.keyword;
    const keyword =
      typeof keywordValue === "string" ? keywordValue.trim() : "";

    if (!keyword || keyword.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Keyword is required and must be a string of 100 characters or fewer",
      });
    }

    const categoryValue = req.query.category;
    if (categoryValue !== undefined && typeof categoryValue !== "string") {
      return res.status(400).json({
        success: false,
        message: "Category must be a comma-separated list of category IDs",
      });
    }

    const categoryIds = categoryValue
      ? categoryValue.split(",").map((categoryId) => categoryId.trim()).filter(Boolean)
      : [];
    if (
      categoryIds.length > 100 ||
      categoryIds.some((categoryId) => !mongoose.Types.ObjectId.isValid(categoryId))
    ) {
      return res.status(400).json({
        success: false,
        message: "Category IDs are invalid",
      });
    }

    const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const searchQuery = {
      title: { $regex: escapedKeyword, $options: "i" },
    };
    if (categoryIds.length) searchQuery.category = { $in: categoryIds };

    const searchResults = await Product.find(searchQuery).limit(100);

    res.status(200).json({
      success: true,
      data: searchResults,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Unable to search products",
    });
  }
};

module.exports = { searchProducts };
