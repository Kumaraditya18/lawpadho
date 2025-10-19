import express from "express";
import { getPapers, uploadPaper } from "../controllers/paperController.js";
import { protect } from "../middlewares/auth.js";
import upload from "../utils/fileUpload.js";

const router = express.Router();

router.get("/", getPapers);
router.post("/", protect, upload.single("file"), uploadPaper);

export default router;
