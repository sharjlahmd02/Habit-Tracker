import express from "express";
import { toggleHabit, getTodayTracking } from "../controllers/trackingController.js";

const router = express.Router();

router.post("/toggle", toggleHabit);
router.get("/", getTodayTracking);

export default router;