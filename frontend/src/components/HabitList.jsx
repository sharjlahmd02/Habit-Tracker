import { useState, useEffect, useRef } from "react";
import { FaFire } from "react-icons/fa";
import { FiMoreVertical } from "react-icons/fi";

const HabitList = ({ habits, setHabits, setEditingHabit, fetchStreaks }) => {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const menuRef = useRef();

  const toggleMenu = (id) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ DELETE
  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:5000/api/habits/${deleteId}`, {
        method: "DELETE",
      });

      setHabits(habits.filter((h) => h._id !== deleteId));
      setDeleteId(null);
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const toggleHabit = async (habitId) => {
    const today = new Date().toISOString().split("T")[0];

    try {
      const res = await fetch("http://localhost:5000/api/tracking/toggle", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ habitId, date: today }),
      });

      const data = await res.json();

      // ✅ instant checkbox update
      setHabits((prev) =>
        prev.map((h) =>
          h._id === habitId
            ? {
                ...h,
                done: data.completed,
              }
            : h,
        ),
      );

      // ✅ refresh streak cards instantly
      fetchStreaks();

      // ✅ notify heatmap
      window.dispatchEvent(new Event("trackingUpdated"));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 p-5 rounded-xl">
      {/* Header */}
      <div className="flex justify-between mb-5">
        <h2 className="text-sm text-slate-200">Your Habits</h2>
        <span className="text-xs text-slate-400">{habits.length} active</span>
      </div>

      {/* List */}
      <div className="space-y-2">
        {habits.map((habit) => (
          <div
            key={habit._id}
            className="flex items-center justify-between px-4 py-3 rounded-lg border bg-slate-800 border-slate-700"
          >
            {/* LEFT */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={habit.done}
                onChange={() => toggleHabit(habit._id)}
                className="w-4 h-4 accent-emerald-500 cursor-pointer"
              />

              <span
                className={`text-sm ${
                  habit.done ? "line-through text-slate-500" : "text-slate-200"
                }`}
              >
                {habit.name}
              </span>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3 relative" ref={menuRef}>
              {/* Streak */}
              <div className="flex items-center gap-1 text-xs text-amber-400">
                <FaFire />
                <span>{habit.streak}</span>
              </div>

              {/* 3 DOT MENU */}
              <button
                onClick={() => toggleMenu(habit._id)}
                className="text-slate-400 hover:text-white"
              >
                <FiMoreVertical />
              </button>

              {/* DROPDOWN */}
              {openMenuId === habit._id && (
                <div className="absolute right-0 top-8 bg-slate-900 border border-slate-700 rounded-lg shadow-lg w-28 z-10">
                  <button
                    onClick={() => {
                      setEditingHabit(habit);
                      setOpenMenuId(null);
                    }}
                    className="block w-full text-left px-3 py-2 text-sm hover:bg-slate-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      setDeleteId(habit._id);
                      setOpenMenuId(null);
                    }}
                    className="block w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-slate-700"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Custom Delete Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl w-80">
            <h3 className="text-sm text-slate-200 mb-3">Delete Habit</h3>

            <p className="text-xs text-slate-400 mb-5">
              Are you sure you want to delete this habit?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-3 py-1 text-sm bg-slate-700 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-3 py-1 text-sm bg-red-600 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitList;
