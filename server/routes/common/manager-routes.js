const express = require("express");
const {
  getManagerStats,
  getOrdersForManager,
} = require("../../controllers/common/manager-controller");
const { authMiddleware } = require("../../controllers/auth/auth-controller");
const { requireRole } = require("../../middleware/validation");

const router = express.Router();

router.use(authMiddleware, requireRole("admin", "manager"));
router.get("/stats", getManagerStats);
router.get("/orders", getOrdersForManager);

module.exports = router;
