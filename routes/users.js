import express from "express";
import { getUsers } from "../controllers/userController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", protect, getUsers);

export default router;
