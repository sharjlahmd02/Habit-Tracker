import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      enum: ["Health", "Learning", "Mindset", "Creativity"],
      default: "Health"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Habit", habitSchema);