import express from "express";
import { getSessions, createSession } from "../controllers/groupSessionController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", getSessions);
router.post("/", protect, createSession);

export default router;
