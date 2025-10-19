import express from "express";
import { getCounsellings, createCounselling } from "../controllers/counsellingController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", protect, getCounsellings);
router.post("/", protect, createCounselling);

export default router;
