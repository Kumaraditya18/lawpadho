import express from "express";
import { getTheses, createThesis } from "../controllers/thesisController.js";
import { protect } from "../middlewares/auth.js";
import upload from "../utils/fileUpload.js";

const router = express.Router();

router.get("/", getTheses);
router.post("/", protect, upload.array("files"), createThesis);

export default router;
