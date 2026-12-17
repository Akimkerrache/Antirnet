const express = require("express");

const {
  handleImageUpload,
  handleImageUploadMultiple,
  addProduct,
  editProduct,
  fetchAllProducts,
  deleteProduct,
  getTodaysDeals,
  getProductStats,
} = require("../../controllers/admin/products-controller");

const { upload } = require("../../helpers/cloudinary");
const { authMiddleware } = require("../../controllers/auth/auth-controller");
const { requireRole } = require("../../middleware/validation");

const router = express.Router();

router.get("/todays-deals", getTodaysDeals);

router.use(authMiddleware, requireRole("admin", "manager"));
router.post("/upload-image", upload.single("my_file"), handleImageUpload);
router.post(
  "/upload-images",
  upload.array("my_files", 5),
  handleImageUploadMultiple,
);
router.post("/add", addProduct);
router.put("/edit/:id", editProduct);
router.delete("/delete/:id", deleteProduct);
router.get("/get", fetchAllProducts);
router.get("/stats/:id", getProductStats);

module.exports = router;
