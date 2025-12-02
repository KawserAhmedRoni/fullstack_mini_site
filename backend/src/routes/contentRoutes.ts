import express from "express";
import multer from "multer";
import path from "path";
import { getContent, updateContent } from "../controllers/contentController";

const router = express.Router();

// simple storage: save in uploads with original filename prefixed by timestamp
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = Date.now() + "-" + file.fieldname + ext;
    cb(null, name);
  }
});
const upload = multer({ storage });

router.get("/", getContent);
router.post("/update", upload.single("bannerImage"), updateContent);

export default router;
