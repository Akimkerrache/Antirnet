const express = require("express");

const {
  addAddress,
  fetchAllAddress,
  editAddress,
  deleteAddress,
} = require("../../controllers/shop/address-controller");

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
    body("address").trim().notEmpty().isLength({ max: 300 }),
    body("city").trim().notEmpty().isLength({ max: 120 }),
    body("postalCode").trim().notEmpty().isLength({ max: 30 }),
    body("phone").trim().matches(/^\+?[0-9]{7,15}$/),
    body("note").optional().trim().isLength({ max: 500 }),
  ],
  validateRequest,
  requireOwner("body"),
  addAddress,
);
router.get(
  "/get/:userId",
  param("userId").isMongoId(),
  validateRequest,
  requireOwner("params"),
  fetchAllAddress,
);
router.delete(
  "/delete/:userId/:addressId",
  [param("userId").isMongoId(), param("addressId").isMongoId()],
  validateRequest,
  requireOwner("params"),
  deleteAddress,
);
router.put(
  "/update/:userId/:addressId",
  [
    param("userId").isMongoId(),
    param("addressId").isMongoId(),
    body("address").optional().trim().notEmpty().isLength({ max: 300 }),
    body("city").optional().trim().notEmpty().isLength({ max: 120 }),
    body("postalCode").optional().trim().notEmpty().isLength({ max: 30 }),
    body("phone").optional().trim().matches(/^\+?[0-9]{7,15}$/),
    body("note").optional().trim().isLength({ max: 500 }),
  ],
  validateRequest,
  requireOwner("params"),
  editAddress,
);

module.exports = router;
