const express = require("express");
const { dbConnect } = require("./utiles/db");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");
const hpp = require("hpp");
const {
  authLimiter,
  apiLimiter,
  corsOrigin,
} = require("./middleware/security");
const { rejectUnsafeKeys } = require("./middleware/validation");
const authRouter = require("./routes/auth/auth-routes");
const adminProductsRouter = require("./routes/admin/products-routes");
const adminOrderRouter = require("./routes/admin/order-routes");
const adminCategoryRouter = require("./routes/admin/category-routes");
const adminUsersRouter = require("./routes/admin/users-routes");
const shopProductsRouter = require("./routes/shop/products-routes");
const shopCartRouter = require("./routes/shop/cart-routes");
const shopAddressRouter = require("./routes/shop/address-routes");
const shopOrderRouter = require("./routes/shop/order-routes");
const shopSearchRouter = require("./routes/shop/search-routes");
const shopReviewRouter = require("./routes/shop/review-routes");
const commonFeatureRouter = require("./routes/common/feature-routes");
const managerRoutes = require("./routes/common/manager-routes");

require("dotenv").config();
const app = express();
const PORT = process.env.PORT || 5001;

app.disable("x-powered-by");

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://antirnet.com",
  "https://www.antirnet.com",
  ...(process.env.CORS_ORIGINS || "").split(",").filter(Boolean),
];

app.use(helmet());
app.use(
  cors({
    origin: corsOrigin(allowedOrigins),
    methods: ["GET", "POST", "DELETE", "PUT", "PATCH", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true, // Critical for cookies
  }),
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "100kb" }));
app.use(cookieParser());
app.use(hpp());
app.use(rejectUnsafeKeys);
app.use("/api", apiLimiter);
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

// 4. Routes
app.use("/api/auth", authRouter);
app.use("/api/admin/products", adminProductsRouter);
app.use("/api/admin/orders", adminOrderRouter);
app.use("/api/admin/category", adminCategoryRouter);
app.use("/api/admin/users", adminUsersRouter);
app.use("/api/manager", managerRoutes);
app.use("/api/shop/products", shopProductsRouter);
app.use("/api/shop/cart", shopCartRouter);
app.use("/api/shop/address", shopAddressRouter);
app.use("/api/shop/order", shopOrderRouter);
app.use("/api/shop/search", shopSearchRouter);
app.use("/api/shop/review", shopReviewRouter);
app.use("/api/common/feature", commonFeatureRouter);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route introuvable",
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status || 500;
  console.error("API error:", error);
  res.status(status).json({
    success: false,
    message:
      status >= 500 && process.env.NODE_ENV === "production"
        ? "Erreur interne du serveur"
        : error.message,
  });
});

async function startServer() {
  await dbConnect();
  app.listen(PORT, () => console.log(`Server is now running on port ${PORT}`));
}

startServer().catch((error) => {
  console.error("Unable to start server:", error.message);
  process.exitCode = 1;
});
