import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {
  const [habits, setHabits] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Health");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editCategory, setEditCategory] = useState("Health");
  // fetch habits
  const fetchHabits = async () => {
    const res = await API.get("/habits");
    setHabits(res.data);
  };

  // delete habit
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this habit?")) return;
    await API.delete(`/habits/${id}`);
    fetchHabits(); // refresh list
  };

  // start editing
  const startEdit = (habit) => {
    setEditingId(habit._id);
    setEditName(habit.name);
    setEditCategory(habit.category);
  };

  const handleUpdate = async (id) => {
    await API.put(`/habits/${id}`, {
      name: editName,
      category: editCategory,
    });

    setEditingId(null);
    fetchHabits();
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  // create habit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) return;

    await API.post("/habits", { name, category });

    setName("");
    setCategory("Health");

    fetchHabits(); // refresh list
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Habit Tracker</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-6 flex gap-3">
        <input
          type="text"
          placeholder="Enter habit..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-4 py-2 rounded bg-gray-800 border border-gray-700 outline-none"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 rounded bg-gray-800 border border-gray-700"
        >
          <option>Health</option>
          <option>Learning</option>
          <option>Mindset</option>
          <option>Creativity</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </form>

      {/* Habit List */}
      <div className="space-y-3">
        {habits.map((habit) => (
          <div
            key={habit._id}
            className="bg-gray-800 p-4 rounded flex justify-between items-center"
          >
            {editingId === habit._id ? (
              <div className="flex gap-2 w-full">
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="px-2 py-1 bg-gray-700 rounded w-full"
                />

                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="bg-gray-700 rounded px-2"
                >
                  <option>Health</option>
                  <option>Learning</option>
                  <option>Mindset</option>
                  <option>Creativity</option>
                </select>

                <button
                  onClick={() => handleUpdate(habit._id)}
                  className="bg-green-600 px-2 rounded"
                >
                  Save
                </button>
              </div>
            ) : (
              <>
                <div>
                  <p className="font-semibold">{habit.name}</p>
                  <p className="text-sm text-gray-400">{habit.category}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(habit)}
                    className="bg-yellow-500 px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(habit._id)}
                    className="bg-red-600 px-3 py-1 rounded text-sm"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
