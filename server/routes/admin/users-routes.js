const express = require("express");

const {
  getAllUsers,
  getAllClients,
} = require("../../controllers/admin/users-controller");
const router = express.Router();
const { authMiddleware } = require("../../controllers/auth/auth-controller");
const { requireRole } = require("../../middleware/validation");

router.use(authMiddleware, requireRole("admin"));
router.get("/get", getAllUsers);
router.get("/clients/get", getAllClients);

module.exports = router;
