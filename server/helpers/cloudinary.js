const cloudinary = require("cloudinary").v2;
const multer = require("multer");

// console.log("Cloudinary Config:", {
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "dk8znckcb",
  api_key: process.env.CLOUDINARY_API_KEY || "997328819253123",
  api_secret:
    process.env.CLOUDINARY_API_SECRET || "EbDtP83qNjqmBw4iY3JUClpCz9Q",
});

const storage = new multer.memoryStorage();

async function imageUploadUtil(file) {
  const result = await cloudinary.uploader.upload(file, {
    resource_type: "auto",
  });

  return result;
}

const upload = multer({ storage });

module.exports = { upload, imageUploadUtil };
