import { useState, useEffect } from "react";

const HabitForm = ({
  addHabit,
  editingHabit,
  setEditingHabit,
  setHabits,
  habits,
}) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Health");
  const [loading, setLoading] = useState(false);

  // ✅ Fill form when editing
  useEffect(() => {
    if (editingHabit) {
      setName(editingHabit.name);
      setCategory(editingHabit.category);
    }
  }, [editingHabit]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      setLoading(true);

      // ✅ EDIT
      if (editingHabit) {
        const res = await fetch(
          `http://localhost:5000/api/habits/${editingHabit._id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, category }),
          }
        );

        const updated = await res.json();

        setHabits(
          habits.map((h) =>
            h._id === updated._id ? { ...h, ...updated } : h
          )
        );

        setEditingHabit(null);

      } else {
        // ✅ CREATE
        const res = await fetch("http://localhost:5000/api/habits", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, category }),
        });

        const data = await res.json();

        addHabit({
          ...data,
          streak: 0,
          done: false,
        });
      }

      setName("");
      setCategory("Health");

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-xl">
      <h3 className="text-sm font-medium mt-1 text-slate-200 mb-5">
        Add New Habit
      </h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Enter habit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
        >
          <option>Health</option>
          <option>Learning</option>
          <option>Work</option>
          <option>Education</option>
          <option>Other</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-500 transition text-sm font-medium py-2 rounded-lg mt-4 disabled:opacity-50"
        >
          {editingHabit ? "Update Habit" : "Add Habit"}
        </button>
      </form>
    </div>
  );
};

export default HabitForm;