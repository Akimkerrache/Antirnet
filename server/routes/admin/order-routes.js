const express = require("express");

const {
  getAllOrdersOfAllUsers,
  getOrderDetailsForAdmin,
  updateOrderStatuses,
  getTopSellingProducts,
  getTopEarningProducts,
} = require("../../controllers/admin/order-controller");

const router = express.Router();
const { authMiddleware } = require("../../controllers/auth/auth-controller");
const { requireRole } = require("../../middleware/validation");

router.use(authMiddleware, requireRole("admin", "manager"));
router.get("/get", getAllOrdersOfAllUsers);
router.get("/details/:id", getOrderDetailsForAdmin);
router.put("/update/:id", updateOrderStatuses);
router.get("/top-selling-products", getTopSellingProducts);
router.get("/top-earning-products", getTopEarningProducts);

module.exports = router;
