import mongoose from "mongoose";

const trackingSchema = new mongoose.Schema({
  habitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Habit",
    required: true
  },
  date: {
    type: String, // "2026-05-02"
    required: true
  },
  completed: {
    type: Boolean,
    default: true
  }
});

export default mongoose.model("Tracking", trackingSchema);