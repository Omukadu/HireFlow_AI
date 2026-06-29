import multer from "multer";

const storage = multer.memoryStorage();
export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = /pdf|doc|docx|png|jpeg|jpg/i.test(file.mimetype);
    cb(ok ? null : new Error("Unsupported file type"), ok);
  },
});
