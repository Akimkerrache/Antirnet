const express = require("express");

const {
  createOrder,
  getAllOrdersByUser,
  getOrderDetails,
  capturePayment,
} = require("../../controllers/shop/order-controller");

const router = express.Router();
const { body, param } = require("express-validator");
const { authMiddleware } = require("../../controllers/auth/auth-controller");
const {
  requireOwner,
  validateRequest,
} = require("../../middleware/validation");

function authorizeOrderCreation(req, res, next) {
  if (req.body.isQuickOrder && !req.body.sellerId) return next();
  return authMiddleware(req, res, () => {
    if (
      req.user.role === "client" &&
      req.body.userId &&
      req.body.userId.toString() !== req.user.id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Accès refusé à cette commande",
      });
    }
    return next();
  });
}

router.post(
  "/create",
  authorizeOrderCreation,
  body("userId").optional({ nullable: true }).isMongoId(),
  body("productId").optional().isMongoId(),
  body("quantity").optional().isInt({ min: 1, max: 100 }),
  validateRequest,
  createOrder,
);
router.post(
  "/capture",
  authMiddleware,
  [
    body("paymentId").trim().notEmpty().isLength({ max: 255 }),
    body("payerId").trim().notEmpty().isLength({ max: 255 }),
    body("orderId").isMongoId(),
  ],
  validateRequest,
  capturePayment,
);
router.get(
  "/list/:userId",
  authMiddleware,
  param("userId").isMongoId(),
  validateRequest,
  requireOwner("params"),
  getAllOrdersByUser,
);
router.get(
  "/details/:id",
  authMiddleware,
  param("id").isMongoId(),
  validateRequest,
  getOrderDetails,
);


module.exports = router;
