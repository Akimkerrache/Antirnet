const express = require("express");
const {
  registerUser,
  loginUser,
  logoutUser,
  authMiddleware,
} = require("../../controllers/auth/auth-controller");
const { body } = require("express-validator");
const { validateRequest } = require("../../middleware/validation");

const router = express.Router();

router.post(
  "/register",
  [
    body("userName").trim().isLength({ min: 2, max: 50 }).withMessage("Nom invalide"),
    body("email").trim().isEmail().normalizeEmail(),
    body("phone").optional({ checkFalsy: true }).trim().matches(/^\+?[0-9]{7,15}$/),
    body("password").isLength({ min: 8, max: 128 }),
  ],
  validateRequest,
  registerUser,
);
router.post(
  "/login",
  [
    body("identifier").trim().notEmpty().isLength({ max: 180 }),
    body("password").isString().notEmpty().isLength({ max: 128 }),
  ],
  validateRequest,
  loginUser,
);
router.post("/logout", logoutUser);
router.get("/check-auth", authMiddleware, (req, res) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    message: "Authenticated user!",
    user,
  });
});

module.exports = router;
