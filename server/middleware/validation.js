const { validationResult } = require("express-validator");
const mongoose = require("mongoose");

function validateRequest(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  return res.status(400).json({
    success: false,
    message: "Données invalides",
    errors: errors.array({ onlyFirstError: true }).map((error) => ({
      field: error.path,
      message: error.msg,
    })),
  });
}

function rejectUnsafeKeys(req, res, next) {
  const hasUnsafeKey = (value) => {
    if (!value || typeof value !== "object") return false;
    return Object.entries(value).some(
      ([key, child]) =>
        key.startsWith("$") ||
        key.includes(".") ||
        hasUnsafeKey(child),
    );
  };

  if (
    hasUnsafeKey(req.body) ||
    hasUnsafeKey(req.query) ||
    hasUnsafeKey(req.params)
  ) {
    return res.status(400).json({
      success: false,
      message: "Paramètre de requête invalide",
    });
  }

  return next();
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Accès refusé",
      });
    }
    return next();
  };
}

function requireOwner(source, field = "userId") {
  return (req, res, next) => {
    const requestedUserId = req[source]?.[field];
    if (
      !requestedUserId ||
      !mongoose.isValidObjectId(requestedUserId) ||
      requestedUserId.toString() !== req.user.id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Accès refusé à cette ressource",
      });
    }
    return next();
  };
}

module.exports = {
  rejectUnsafeKeys,
  requireOwner,
  requireRole,
  validateRequest,
};
