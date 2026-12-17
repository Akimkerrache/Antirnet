const mongoose = require("mongoose");
mongoose.set("debug", process.env.NODE_ENV === "development");
module.exports.dbConnect = async () => {
  if (!process.env.DB_URL) {
    throw new Error("DB_URL is required");
  }
  await mongoose.connect(process.env.DB_URL);
  console.log("Database connected....");
};
