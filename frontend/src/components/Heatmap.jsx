import React, { useEffect, useState } from "react";

const Heatmap = ({ totalHabits }) => {
  const [tracking, setTracking] = useState([]);

  const getColor = (value) => {
    if (value === 0) return "bg-slate-700/40";
    if (value === 1) return "bg-emerald-900/30";
    if (value === 2) return "bg-emerald-700/40";
    if (value === 3) return "bg-emerald-500/50";
    return "bg-emerald-400/70";
  };

  // ✅ FETCH REAL TRACKING DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/tracking/all");
        const data = await res.json();
        setTracking(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();

    // ✅ realtime updates
    window.addEventListener("trackingUpdated", fetchData);

    return () => {
      window.removeEventListener("trackingUpdated", fetchData);
    };
  }, []);

  // convert tracking -> map by date
  const getValueByDate = (dateStr) => {
    const records = tracking.filter((t) => t.date === dateStr && t.completed);

    // multiple habits = intensity
    return records.length;
  };

  // generate last 365 days
  const generateYearData = () => {
    const days = 365;
    const today = new Date();
    const data = [];

    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(today.getDate() - i);

      const dateStr = date.toISOString().split("T")[0];

      data.push({
        date: new Date(date),
        value: getValueByDate(dateStr),
      });
    }

    return data.reverse();
  };

  const alignToSunday = (data) => {
    const firstDay = data[0].date.getDay();
    const padding = Array.from({ length: firstDay }, () => ({
      date: null,
      value: 0,
    }));

    return [...padding, ...data];
  };

  const groupByWeeks = (data) => {
    const weeks = [];
    let week = [];

    data.forEach((day) => {
      week.push(day);
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    });

    if (week.length) weeks.push(week);

    return weeks;
  };

  const getMonthLabels = (weeks) => {
    const labels = [];
    let lastMonth = -1;

    weeks.forEach((week, i) => {
      const valid = week.find((d) => d.date !== null);
      if (!valid) return;

      const month = valid.date.getMonth();

      if (month !== lastMonth) {
        labels.push({
          index: i,
          label: valid.date.toLocaleString("default", { month: "short" }),
        });
        lastMonth = month;
      }
    });

    return labels;
  };

  const rawData = generateYearData();
  const alignedData = alignToSunday(rawData);
  const weeks = groupByWeeks(alignedData);
  const monthLabels = getMonthLabels(weeks);

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="w-full bg-slate-800/40 border border-slate-700 p-5 rounded-xl">
      <div className="flex justify-between mb-4">
        <h2 className="text-sm text-slate-200">Activity</h2>
        <span className="text-xs text-slate-400">Last 12 months</span>
      </div>

      <div className="overflow-x-auto scrollbar-hide">
        {/* Months */}
        <div className="flex mb-2">
          <div className="w-8" />
          <div className="flex gap-[3px] text-[10px] text-slate-400">
            {weeks.map((_, i) => {
              const label = monthLabels.find((m) => m.index === i);
              return (
                <div key={i} className="w-[13px]">
                  {label ? label.label : ""}
                </div>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="flex gap-2">
          <div className="flex flex-col justify-between text-[10px] text-slate-500 py-1 h-[110px]">
            {weekdays.map((d, i) =>
              i % 2 !== 0 ? <span key={i}>{d}</span> : <span key={i}></span>,
            )}
          </div>

          <div className="flex gap-[3px]">
            {weeks.map((week, i) => (
              <div key={i} className="flex flex-col gap-[3px]">
                {week.map((day, j) => (
                  <div
                    key={j}
                    title={
                      day.date
                        ? `${day.value} habits on ${day.date.toLocaleDateString(
                            "en-US",
                            {
                              weekday: "long",
                              month: "long",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}`
                        : ""
                    }
                    className={`w-[13px] h-[13px] rounded-xs ${
                      day.date ? getColor(day.value) : "bg-transparent"
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-end items-center mt-4 text-xs text-slate-400 gap-2">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((lvl) => (
          <div key={lvl} className={`w-3 h-3 rounded-sm ${getColor(lvl)}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
};

export default Heatmap;
