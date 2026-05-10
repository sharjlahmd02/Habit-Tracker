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
  const [habits, setHabits] = useState([]);
  const [editingHabit, setEditingHabit] = useState(null);
  const [quote, setQuote] = useState(null);
  const [streaks, setStreaks] = useState([]);

  const addHabit = (habit) => {
    setHabits([...habits, habit]);
  };

  const enrichedHabits = habits.map((habit) => {
    const streak = streaks.find((s) => s.habitId === habit._id);

    return {
      ...habit,
      streak: streak?.currentStreak || 0,
      bestStreak: streak?.bestStreak || 0,
    };
  });

  // ✅ FETCH HABITS
  useEffect(() => {
    const fetchHabits = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/habits");
        const data = await res.json();

        const formatted = data.map((h) => ({
          ...h,
          streak: 0,
          done: false,
        }));

        setHabits(formatted);
      } catch (err) {
        console.error("Error fetching habits:", err);
      }
    };

    fetchHabits();
  }, []);

  useEffect(() => {
    const quotes = [
      { content: "Stay consistent, results will come.", author: "Unknown" },
      { content: "Discipline beats motivation.", author: "Unknown" },
      { content: "Small steps every day.", author: "Unknown" },
      { content: "Push yourself, no one else will.", author: "Unknown" },
    ];

    const saved = localStorage.getItem("dailyQuote");

    if (saved) {
      const parsed = JSON.parse(saved);

      const now = Date.now();
      const diff = now - parsed.timestamp;

      // ✅ 24 hours = 86400000 ms
      if (diff < 86400000) {
        setQuote(parsed.quote);
        return;
      }
    }

    // ✅ get new quote
    const random = quotes[Math.floor(Math.random() * quotes.length)];

    setQuote(random);

    localStorage.setItem(
      "dailyQuote",
      JSON.stringify({
        quote: random,
        timestamp: Date.now(),
      }),
    );
  }, []);

  useEffect(() => {
    const fetchTracking = async () => {
      const today = new Date().toISOString().split("T")[0];

      try {
        const res = await fetch(
          `http://localhost:5000/api/tracking?date=${today}`,
        );
        const trackingData = await res.json();

        setHabits((prev) =>
          prev.map((h) => {
            const found = trackingData.find((t) => t.habitId === h._id);

            return {
              ...h,
              done: found ? found.completed : false,
            };
          }),
        );
      } catch (err) {
        console.error(err);
      }
    };

    if (habits.length > 0) {
      fetchTracking();
    }
  }, [habits.length]);

  useEffect(() => {
    const fetchAllTracking = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/tracking/all");
        const tracking = await res.json();

        // group by habitId
        const grouped = {};

        tracking.forEach((t) => {
          if (!grouped[t.habitId]) {
            grouped[t.habitId] = [];
          }
          grouped[t.habitId].push(t);
        });

        // calculate streaks
        const calculateStreaks = (records) => {
          const sorted = records
            .filter((r) => r.completed)
            .sort((a, b) => new Date(a.date) - new Date(b.date));

          let best = 0;
          let current = 0;
          let prevDate = null;

          sorted.forEach((r) => {
            const currDate = new Date(r.date);

            if (!prevDate) {
              current = 1;
            } else {
              const diff = (currDate - prevDate) / (1000 * 60 * 60 * 24);

              if (diff === 1) {
                current++;
              } else {
                current = 1;
              }
            }

            best = Math.max(best, current);
            prevDate = currDate;
          });

          // current streak (reverse check from today)
          let today = new Date();
          let streak = 0;

          for (let i = sorted.length - 1; i >= 0; i--) {
            const d = new Date(sorted[i].date);
            const diff = (today - d) / (1000 * 60 * 60 * 24);

            if (diff <= 1) {
              streak++;
              today = d;
            } else {
              break;
            }
          }

          return { currentStreak: streak, bestStreak: best };
        };

        setHabits((prev) =>
          prev.map((h) => {
            const records = grouped[h._id] || [];

            const { currentStreak, bestStreak } = calculateStreaks(records);

            return {
              ...h,
              streak: currentStreak,
              bestStreak,
            };
          }),
        );
      } catch (err) {
        console.error(err);
      }
    };

    if (habits.length > 0) {
      fetchAllTracking();
    }
  }, [habits.length]);

  const fetchStreaks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/streaks");
      const data = await res.json();
      setStreaks(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStreaks();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          Habit Tracker Dashboard
        </h1>

        <p className="text-slate-400 text-sm mt-1 mb-8">
          Build consistency through daily habits
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Active Habits"
            value={habits.length}
            icon={<FaBullseye />}
            color="text-slate-300"
          />
          <StatCard
            title="Completion Rate"
            value={
              habits.length > 0
                ? `${Math.round((habits.filter((h) => h.done).length / habits.length) * 100)}%`
                : "0%"
            }
            icon={<IoMdStats />}
            color="text-emerald-400"
          />
          <StatCard
            title="Current Streak"
            value={
              enrichedHabits.length > 0
                ? Math.max(...enrichedHabits.map((h) => h.streak))
                : 0
            }
            icon={<FaFire />}
            color="text-orange-400"
          />

          <StatCard
            title="Best Streak"
            value={
              enrichedHabits.length > 0
                ? Math.max(...enrichedHabits.map((h) => h.bestStreak || 0), 0)
                : 0
            }
            icon={<GiTrophy />}
            color="text-emerald-400"
          />
        </div>

        <div className="flex gap-6">
          <div className="w-[25%] space-y-6">
            <HabitForm
              addHabit={addHabit}
              editingHabit={editingHabit}
              setEditingHabit={setEditingHabit}
              habits={habits}
              setHabits={setHabits}
            />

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

          <div className="w-[75%] space-y-6">
            <Heatmap />

            <HabitList
              habits={enrichedHabits}
              setHabits={setHabits}
              setEditingHabit={setEditingHabit}
              totalHabits={habits.length}
              fetchStreaks={fetchStreaks}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
