const express = require("express");

const {
  getFilteredProducts,
  getProductDetails,
} = require("../../controllers/shop/products-controller");

const router = express.Router();
const { query, param } = require("express-validator");
const { validateRequest } = require("../../middleware/validation");

router.get(
  "/get",
  [
    query("category")
      .optional()
      .custom((value) => value.split(",").every((id) => id.match(/^[a-f\d]{24}$/i)))
      .withMessage("Catégorie invalide"),
    query("brand").optional().isString().isLength({ max: 300 }),
    query("sortBy")
      .optional()
      .isIn(["price-lowtohigh", "price-hightolow", "title-atoz", "title-ztoa"]),
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
  ],
  validateRequest,
  getFilteredProducts,
);
router.get(
  "/get/:id",
  param("id").isMongoId(),
  validateRequest,
  getProductDetails,
);

module.exports = router;
