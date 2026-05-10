import express from "express";
import { toggleHabit, getTodayTracking, getAllTracking} from "../controllers/trackingController.js";

const router = express.Router();

router.post("/toggle", toggleHabit);
router.get("/", getTodayTracking);
router.get("/all", getAllTracking);

export default router;