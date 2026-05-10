import Tracking from "../models/Tracking.js";

// MARK COMPLETE / TOGGLE
export const toggleHabit = async (req, res) => {
  try {
    const { habitId, date } = req.body;

    const existing = await Tracking.findOne({ habitId, date });

    if (existing) {
      existing.completed = !existing.completed;
      await existing.save();
      return res.json(existing);
    }

    const newTrack = new Tracking({
      habitId,
      date,
      completed: true
    });

    await newTrack.save();

    res.status(201).json(newTrack);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET TODAY TRACKING
export const getTodayTracking = async (req, res) => {
  try {
    const { date } = req.query;

    const data = await Tracking.find({ date });

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL TRACKING (FOR HEATMAP)
export const getAllTracking = async (req, res) => {
  try {
    const data = await Tracking.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}; 