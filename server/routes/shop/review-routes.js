const express = require("express");

const {
  addProductReview,
  getProductReviews,
} = require("../../controllers/shop/product-review-controller");

const router = express.Router();
const { body } = require("express-validator");
const { authMiddleware } = require("../../controllers/auth/auth-controller");
const { requireOwner, validateRequest } = require("../../middleware/validation");

router.get("/:productId", getProductReviews);
router.post(
  "/add",
  authMiddleware,
  [
    body("userId").isMongoId(),
    body("productId").isMongoId(),
    body("reviewMessage").trim().isLength({ min: 2, max: 1000 }),
    body("reviewValue").isInt({ min: 1, max: 5 }),
  ],
  validateRequest,
  requireOwner("body"),
  addProductReview,
);

module.exports = router;
