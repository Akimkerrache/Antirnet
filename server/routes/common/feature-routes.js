const express = require("express");

const {
  addFeatureImage,
  getFeatureImages,
} = require("../../controllers/common/feature-controller");

const router = express.Router();
const { authMiddleware } = require("../../controllers/auth/auth-controller");
const { requireRole } = require("../../middleware/validation");

router.get("/get", getFeatureImages);
router.post("/add", authMiddleware, requireRole("admin", "manager"), addFeatureImage);

module.exports = router;
