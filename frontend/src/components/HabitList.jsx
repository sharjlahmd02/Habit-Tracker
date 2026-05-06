import { useState } from "react";
import { FaFire } from "react-icons/fa";

const HabitList = () => {
  const [habits, setHabits] = useState([
    { id: 1, name: "Drink Water", streak: 5, done: false },
    { id: 2, name: "Exercise", streak: 3, done: true },
    { id: 3, name: "Read Book", streak: 7, done: false },
    { id: 4, name: "Meditation", streak: 2, done: false },
  ]);

  const toggleHabit = (id) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id ? { ...habit, done: !habit.done } : habit
      )
    );
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 p-5 rounded-xl">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-medium text-slate-200">
          Your Habits
        </h2>

        <span className="text-xs text-slate-400">
          {habits.length} active
        </span>
      </div>

      {/* List */}
      <div className="space-y-2">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className={`flex items-center justify-between px-4 py-3 rounded-lg border transition
              ${
                habit.done
                  ? "bg-slate-700/40 border-slate-600"
                  : "bg-slate-800 border-slate-700 hover:bg-slate-700/40"
              }`}
          >

            {/* Left side */}
            <div className="flex items-center gap-3">

              <input
                type="checkbox"
                checked={habit.done}
                onChange={() => toggleHabit(habit.id)}
                className="w-4 h-4 accent-emerald-500 cursor-pointer"
              />

              <span
                className={`text-sm font-medium tracking-tight ${
                  habit.done
                    ? "line-through text-slate-500"
                    : "text-slate-200"
                }`}
              >
                {habit.name}
              </span>

            </div>

            {/* Right side (streak) */}
            <div className="flex items-center gap-1 text-xs text-amber-400">
              <FaFire className="text-sm" />
              <span className="font-medium">{habit.streak}</span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default HabitList;