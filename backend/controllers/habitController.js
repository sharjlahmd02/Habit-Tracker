import Habit from "../models/Habit.js";

// CREATE HABIT
export const createHabit = async (req, res) => {
  try {
    const { name, category } = req.body;

    const habit = new Habit({ name, category });
    await habit.save();

    res.status(201).json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL HABITS
export const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find().sort({ createdAt: -1 });
    res.status(200).json(habits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// UPDATE HABIT
export const updateHabit = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category } = req.body;

    const habit = await Habit.findByIdAndUpdate(
      id,
      { name, category },
      { new: true, runValidators: true }
    );

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    res.status(200).json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// DELETE HABIT
export const deleteHabit = async (req, res) => {
  try {
    const { id } = req.params;

    const habit = await Habit.findByIdAndDelete(id);

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    res.status(200).json({ message: "Habit deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};