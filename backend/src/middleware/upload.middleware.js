import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "ecommerce-blogs",
    allowed_formats: ["jpg", "jpeg", "png", "webp", "gif"],
    transformation: [{ width: 1200, height: 800, crop: "limit" }],
  },
});

const storageMultiple = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "ecommerce-blogs/gallery",
    allowed_formats: ["jpg", "jpeg", "png", "webp", "gif"],
    transformation: [{ width: 800, height: 600, crop: "limit" }],
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only images are allowed"), false);
    }
  },
});

const uploadMultiple = multer({
  storage: storageMultiple,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only images are allowed"), false);
    }
  },
});

// For single image upload (field name can be 'image' or 'featuredImage')
export const uploadSingle = (req, res, next) => {
  const uploadHandler = upload.single("image");
  uploadHandler(req, res, (err) => {
    if (err) {
      // Try with field name 'featuredImage'
      const uploadHandlerAlt = upload.single("featuredImage");
      uploadHandlerAlt(req, res, next);
    } else {
      next();
    }
  });
};

// For multiple images upload (field name 'images')
export const uploadMultipleImages = uploadMultiple.array("images", 10);

// For handling both featured image and gallery images
export const uploadBlogImages = (req, res, next) => {
  const multerFields = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
  }).fields([
    { name: 'featuredImage', maxCount: 1 },
    { name: 'images', maxCount: 10 }
  ]);
  
  multerFields(req, res, next);
};

export default upload;