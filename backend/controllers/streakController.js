import Tracking from "../models/Tracking.js";
import Habit from "../models/Habit.js";

// GET STREAKS FOR ALL HABITS
export const getHabitStreaks = async (req, res) => {
  try {
    const habits = await Habit.find();

    const results = [];

    for (const habit of habits) {
      const records = await Tracking.find({
        habitId: habit._id,
        completed: true,
      }).sort({ date: 1 });

      let currentStreak = 0;
      let bestStreak = 0;
      let tempStreak = 0;
      let prevDate = null;

      for (let i = 0; i < records.length; i++) {
        const curr = new Date(records[i].date);

        if (!prevDate) {
          tempStreak = 1;
        } else {
          const diff = (curr - prevDate) / (1000 * 60 * 60 * 24);

          if (diff === 1) {
            tempStreak++;
          } else {
            tempStreak = 1;
          }
        }

        bestStreak = Math.max(bestStreak, tempStreak);
        prevDate = curr;
      }

      // CURRENT STREAK
      currentStreak = 0;

      if (records.length > 0) {
        let currentDate = new Date();

        currentDate.setHours(0, 0, 0, 0);

        for (let i = records.length - 1; i >= 0; i--) {
          const completedDate = new Date(records[i].date);

          completedDate.setHours(0, 0, 0, 0);

          const diff = (currentDate - completedDate) / (1000 * 60 * 60 * 24);

          // today OR yesterday
          if (diff === 0 || diff === 1) {
            currentStreak++;
            currentDate = new Date(completedDate);
          } else {
            break;
          }
        }
      } // current streak (check from last day backwards)
      const today = new Date();
      currentStreak = 0;

      for (let i = records.length - 1; i >= 0; i--) {
        const d = new Date(records[i].date);
        const diff = (today - d) / (1000 * 60 * 60 * 24);

        if (diff <= 1) {
          currentStreak++;
          today.setDate(today.getDate() - 1);
        } else {
          break;
        }
      }

      results.push({
        habitId: habit._id,
        currentStreak,
        bestStreak,
      });
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
