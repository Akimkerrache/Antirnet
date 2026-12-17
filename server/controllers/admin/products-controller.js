const { imageUploadUtil } = require("../../helpers/cloudinary");
const Product = require("../../models/Product");
const Order = require("../../models/Order");

const handleImageUpload = async (req, res) => {
  try {
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    const url = "data:" + req.file.mimetype + ";base64," + b64;
    const result = await imageUploadUtil(url);

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error occured",
    });
  }
};
const handleImageUploadMultiple = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0)
      return res
        .status(400)
        .json({ success: false, message: "Aucune image fournie" });

    const uploadedImages = [];

    for (const file of req.files) {
      const b64 = Buffer.from(file.buffer).toString("base64");
      const url = "data:" + file.mimetype + ";base64," + b64;

      const result = await imageUploadUtil(url);

      // ON STOCKE SEULEMENT L'URL
      uploadedImages.push(result.secure_url);
    }

    res.json({ success: true, images: uploadedImages });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ success: false, message: "Erreur lors de l'upload" });
  }
};

const addProduct = async (req, res) => {
  try {
    const {
      images,
      title,
      description,
      category,
      brand,
      price,
      salePrice,
      purchasePrice,
      totalStock,
      averageReview,
      promoType,
    } = req.body;

    if (!images || images.length < 1 || images.length > 5) {
      return res.status(400).json({
        success: false,
        message: "Vous devez fournir entre 1 et 5 images",
      });
    }

    const newlyCreatedProduct = new Product({
      images,
      title,
      description,
      category,
      brand,
      price,
      salePrice,
      purchasePrice: Number(purchasePrice) || 0,
      totalStock,
      averageReview,
      promoType,
    });

    await newlyCreatedProduct.save();
    res.status(201).json({ success: true, data: newlyCreatedProduct });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

const fetchAllProducts = async (req, res) => {
  try {
    const listOfProducts = await Product.find({});
    res.status(200).json({ success: true, data: listOfProducts });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

const editProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      images,
      title,
      description,
      category,
      brand,
      price,
      salePrice,
      purchasePrice,
      totalStock,
      averageReview,
      promoType,
    } = req.body;

    let findProduct = await Product.findById(id);
    if (!findProduct)
      return res
        .status(404)
        .json({ success: false, message: "Produit non trouvé" });

    findProduct.title = title || findProduct.title;
    findProduct.description = description || findProduct.description;
    findProduct.category = category || findProduct.category;
    findProduct.brand = brand || findProduct.brand;
    findProduct.price = price === "" ? 0 : price || findProduct.price;
    findProduct.salePrice =
      salePrice === "" ? 0 : salePrice || findProduct.salePrice;
    findProduct.purchasePrice =
      purchasePrice === ""
        ? 0
        : Number(purchasePrice) || findProduct.purchasePrice;
    findProduct.totalStock = totalStock || findProduct.totalStock;
    if (images?.length > 0) findProduct.images = images;
    findProduct.averageReview = averageReview || findProduct.averageReview;
    findProduct.promoType = promoType || findProduct.promoType;

    await findProduct.save();
    res.status(200).json({ success: true, data: findProduct });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product)
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });

    res.status(200).json({
      success: true,
      message: "Product delete successfully",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Error occured",
    });
  }
};
const getTodaysDeals = async (req, res) => {
  /* unchanged */
};

const getProductStats = async (req, res) => {
  try {
    const { id } = req.params;
    let { year, month } = req.query;

    const product = await Product.findById(id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Produit non trouvé" });
    }

    const now = new Date();
    year = parseInt(year) || now.getFullYear();
    month = parseInt(month) || now.getMonth() + 1;

    const startOfMonth = new Date(year, month - 1, 1);
    const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);

    // ====================== MONTHLY STATS (only delivered orders) ======================
    const monthlyAgg = await Order.aggregate([
      {
        $match: {
          orderStatus: "delivered",
          orderDate: { $gte: startOfMonth, $lte: endOfMonth },
        },
      },
      { $unwind: "$cartItems" },
      { $match: { "cartItems.productId": id.toString() } },
      {
        $group: {
          _id: { $dayOfMonth: "$orderDate" },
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

    const daysInMonth = new Date(year, month, 0).getDate();
    const dailyData = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const found = monthlyAgg.find((item) => item._id === day) || {
        unitsSold: 0,
        revenue: 0,
      };
      return {
        day,
        unitsSold: found.unitsSold,
        revenue: Math.round(found.revenue),
      };
    });

    const totalUnits = dailyData.reduce((sum, d) => sum + d.unitsSold, 0);
    const totalRevenue = dailyData.reduce((sum, d) => sum + d.revenue, 0);
    const totalCOGS = totalUnits * (product.purchasePrice || 0);
    const totalProfit = totalRevenue - totalCOGS;
    const profitMargin =
      totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : 0;

    // ====================== ALL-TIME STATS (only delivered orders) ======================
    const allTimeAgg = await Order.aggregate([
      { $match: { orderStatus: "delivered" } },
      { $unwind: "$cartItems" },
      { $match: { "cartItems.productId": id.toString() } },
      {
        $group: {
          _id: null,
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
    ]);

    const allTimeUnits = allTimeAgg[0]?.totalUnits || 0;
    const allTimeRevenue = allTimeAgg[0]?.totalRevenue || 0;
    const allTimeCOGS = allTimeUnits * (product.purchasePrice || 0);
    const allTimeProfit = allTimeRevenue - allTimeCOGS;
    const allTimeMargin =
      allTimeRevenue > 0
        ? ((allTimeProfit / allTimeRevenue) * 100).toFixed(1)
        : 0;

    res.status(200).json({
      success: true,
      product,
      stats: {
        monthly: {
          year,
          month,
          totalUnits,
          totalRevenue,
          totalCOGS: Math.round(totalCOGS),
          totalProfit: Math.round(totalProfit),
          profitMargin: parseFloat(profitMargin),
          dailyData,
        },
        allTime: {
          totalUnits: allTimeUnits,
          totalRevenue: Math.round(allTimeRevenue),
          totalCOGS: Math.round(allTimeCOGS),
          totalProfit: Math.round(allTimeProfit),
          profitMargin: parseFloat(allTimeMargin),
        },
      },
    });
  } catch (error) {
    console.error("getProductStats Error:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors du calcul des statistiques",
    });
  }
};

module.exports = {
  handleImageUpload,
  handleImageUploadMultiple,
  addProduct,
  fetchAllProducts,
  editProduct,
  deleteProduct,
  getTodaysDeals,
  getProductStats, // ← NEW
};
