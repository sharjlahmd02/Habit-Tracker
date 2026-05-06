import { useState } from "react";

const HabitForm = ({ addHabit }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Health");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    addHabit({
      id: Date.now(),
      name,
      category,
      streak: 0,
      done: false,
    });

    setName("");
    setCategory("Health");
  };

  
  return (
    <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-xl">

      <h3 className="text-sm font-medium mt-1 text-slate-200 mb-5">
        Add New Habit
      </h3>

      <form onSubmit={handleSubmit} className="space-y-3">

        {/* Habit Name */}
        <input
          type="text"
          placeholder="Enter habit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg mt-0.5 px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg mt-2 px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
        >
          <option>Health</option>
          <option>Learning</option>
          <option>Work</option>
          <option>Education</option>
          <option>Other</option>
        </select>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-500 transition text-sm font-medium py-2 rounded-lg mt-4"
        >
          Add Habit
        </button>

      </form>

    </div>
  );
};

export default HabitForm;