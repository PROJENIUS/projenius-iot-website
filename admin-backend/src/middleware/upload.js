/**
 * FILE: upload.js
 * PATH: admin-backend/src/middleware/upload.js
 * PROJECT: ProJenius Kids
 * PURPOSE: upload module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: Review module exports; no named React component detected by static scan.
 * IMPORTS: multer, path, fs
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = path.resolve("uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, uploadDir),
  filename: (_req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const safeName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;
    callback(null, safeName);
  },
});

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const videoTypes = new Set(["video/mp4", "video/webm", "video/ogg", "video/quicktime"]);

function createFileFilter(allowedTypes, message) {
  return (_req, file, callback) => {
    if (!allowedTypes.has(file.mimetype)) {
      return callback(new Error(message));
    }
    callback(null, true);
  };
}

export const uploadImage = multer({
  storage,
  fileFilter: createFileFilter(imageTypes, "Upload a JPG, PNG, or WebP image."),
  limits: { fileSize: 15 * 1024 * 1024, files: 1 },
});

export const uploadVideo = multer({
  storage,
  fileFilter: createFileFilter(videoTypes, "Upload an MP4, WebM, OGG, or MOV video."),
  limits: { fileSize: 250 * 1024 * 1024, files: 1 },
});
