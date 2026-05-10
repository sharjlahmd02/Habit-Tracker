import express from "express";
import { getHabitStreaks } from "../controllers/streakController.js";

const router = express.Router();

router.get("/", getHabitStreaks);

export default router;