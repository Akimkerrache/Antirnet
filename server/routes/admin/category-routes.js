const express = require("express");

const {
  handleImageUpload,
  addCategory,
  editCategory,
  fetchAllCategories,
  deleteCategory,
} = require("../../controllers/admin/category-controller");

const { upload } = require("../../helpers/cloudinary");
const { authMiddleware } = require("../../controllers/auth/auth-controller");
const { requireRole } = require("../../middleware/validation");

const router = express.Router();

router.get("/", fetchAllCategories);

router.use(authMiddleware, requireRole("admin", "manager"));
router.post("/upload-image", upload.single("my_file"), handleImageUpload);
router.post("/add", addCategory);
router.put("/edit/:id", editCategory);
router.delete("/delete/:id", deleteCategory);

module.exports = router;
