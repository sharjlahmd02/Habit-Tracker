import mongoose from "mongoose";

const trackingSchema = new mongoose.Schema({
  habitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Habit",
    required: true,
  },
  date: {
    type: String, // "2026-05-06"
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
});

export default mongoose.model("Tracking", trackingSchema);