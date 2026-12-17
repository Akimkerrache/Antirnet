const express = require("express");

const {
  addToCart,
  fetchCartItems,
  deleteCartItem,
  updateCartItemQty,
  clearCart,
} = require("../../controllers/shop/cart-controller");

const router = express.Router();
const { body, param } = require("express-validator");
const { authMiddleware } = require("../../controllers/auth/auth-controller");
const {
  requireOwner,
  validateRequest,
} = require("../../middleware/validation");

router.use(authMiddleware);
router.post(
  "/add",
  [
    body("userId").isMongoId(),
    body("productId").isMongoId(),
    body("quantity").isInt({ min: 1, max: 100 }),
  ],
  validateRequest,
  requireOwner("body"),
  addToCart,
);
router.get(
  "/get/:userId",
  param("userId").isMongoId(),
  validateRequest,
  requireOwner("params"),
  fetchCartItems,
);
router.put(
  "/update-cart",
  [
    body("userId").isMongoId(),
    body("productId").isMongoId(),
    body("quantity").isInt({ min: 1, max: 100 }),
  ],
  validateRequest,
  requireOwner("body"),
  updateCartItemQty,
);

/*GCosmosWeb*/
router.delete(
  "/clear/:userId",
  param("userId").isMongoId(),
  validateRequest,
  requireOwner("params"),
  clearCart,
);
/*GCosmosWeb*/

router.delete(
  "/:userId/:productId",
  [param("userId").isMongoId(), param("productId").isMongoId()],
  validateRequest,
  requireOwner("params"),
  deleteCartItem,
);

module.exports = router;
