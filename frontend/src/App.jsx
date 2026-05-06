import StatCard from "./components/StatCard";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import Heatmap from "./components/Heatmap";

import { FaFire } from "react-icons/fa";
import { IoMdStats } from "react-icons/io";
import { GiTrophy } from "react-icons/gi";
import { FaBullseye } from "react-icons/fa";

import { useEffect, useState } from "react";

function App() {
  const [habits, setHabits] = useState([
    { id: 1, name: "Drink Water", streak: 5, done: false, category: "Health" },
    { id: 2, name: "Exercise", streak: 3, done: true, category: "Health" },
  ]);

  const addHabit = (habit) => {
    setHabits([...habits, habit]);
  };

  const [quote, setQuote] = useState(null);

  useEffect(() => {
    const today = new Date().toDateString();
    const saved = localStorage.getItem("dailyQuote");

    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.date === today) {
        setQuote(parsed.quote);
        return;
      }
    }

    const fetchQuote = async () => {
      const res = await fetch("https://type.fit/api/quotes");
      const data = await res.json();

      const random = data[Math.floor(Math.random() * data.length)];

      const finalQuote = {
        content: random.text,
        author: random.author || "Unknown",
      };

      setQuote(finalQuote);

      localStorage.setItem(
        "dailyQuote",
        JSON.stringify({ date: today, quote: finalQuote }),
      );
    };

    fetchQuote();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* HEADER */}
        <h1 className="text-2xl font-semibold tracking-tight">
          Habit Tracker Dashboard
        </h1>

        <p className="text-slate-400 text-sm mt-1 mb-8">
          Build consistency through daily habits
        </p>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Active Habits"
            value={habits.length}
            icon={<FaBullseye />}
            color="text-slate-300"
          />
          <StatCard
            title="Completion Rate"
            value="24%"
            icon={<IoMdStats />}
            color="text-emerald-400"
          />
          <StatCard
            title="Current Streak"
            value="3"
            icon={<FaFire />}
            color="text-orange-400"
          />
          <StatCard
            title="Best Streak"
            value="11"
            icon={<GiTrophy />}
            color="text-emerald-400"
          />
        </div>

        {/* MAIN DASHBOARD GRID */}
        <div className="flex gap-6">
          {/* LEFT PANEL (30%) */}
          <div className="w-[30%] space-y-6">
            <HabitForm addHabit={addHabit} />

            <div className="bg-slate-800/40 border border-slate-700 p-4 rounded-xl mt-7">
              <p className="text-xs text-slate-400">Daily Motivation</p>

              {quote ? (
                <>
                  <h3 className="text-sm font-medium mt-1 text-slate-200 leading-relaxed">
                    “{quote.content}”
                  </h3>
                  <p className="text-xs text-slate-500 mt-2">
                    — {quote.author}
                  </p>
                </>
              ) : (
                <p className="text-sm text-slate-400 mt-1">Loading quote...</p>
              )}
            </div>
          </div>

          {/* RIGHT PANEL (70%) */}
          <div className="w-[70%] space-y-6">
            <Heatmap />

            <HabitList habits={habits} setHabits={setHabits} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
