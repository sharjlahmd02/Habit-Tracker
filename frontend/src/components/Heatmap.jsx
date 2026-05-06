import React from "react";

const Heatmap = () => {
  const getColor = (value) => {
    if (value === 0) return "bg-slate-700/40";
    if (value === 1) return "bg-emerald-900/30";
    if (value === 2) return "bg-emerald-700/40";
    if (value === 3) return "bg-emerald-500/50";
    return "bg-emerald-400/70";
  };

  // ✅ Generate last 365 days
  const generateYearData = () => {
    const days = 365;
    const today = new Date();
    const data = [];

    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(today.getDate() - i);

      data.push({
        date: new Date(date),
        value: Math.floor(Math.random() * 5),
      });
    }

    return data.reverse();
  };

  // ✅ Align start from Sunday (GitHub style)
  const alignToSunday = (data) => {
    const firstDay = data[0].date.getDay(); // 0 = Sunday
    const padding = Array.from({ length: firstDay }, () => ({
      date: null,
      value: 0,
    }));

    return [...padding, ...data];
  };

  // ✅ Convert to weeks
  const groupByWeeks = (data) => {
    const weeks = [];
    let week = [];

    data.forEach((day, i) => {
      week.push(day);

      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    });

    if (week.length) weeks.push(week);

    return weeks;
  };

  // ✅ Month labels (GitHub accurate)
  const getMonthLabels = (weeks) => {
    const labels = [];
    let lastMonth = -1;

    weeks.forEach((week, i) => {
      const validDay = week.find((d) => d.date !== null);
      if (!validDay) return;

      const month = validDay.date.getMonth();

      if (month !== lastMonth) {
        labels.push({
          index: i,
          label: validDay.date.toLocaleString("default", {
            month: "short",
          }),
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

      {/* Header */}
      <div className="flex justify-between mb-4">
        <h2 className="text-sm text-slate-200">Activity</h2>
        <span className="text-xs text-slate-400">Last 12 months</span>
      </div>

      <div className="overflow-x-auto scrollbar-hide">

        {/* Months Row */}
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

        {/* Heatmap */}
        <div className="flex gap-2">

          {/* Weekday labels */}
          <div className="flex flex-col justify-between text-[10px] text-slate-500 py-1 h-[110px]">
            {weekdays.map((day, i) =>
              i % 2 !== 0 ? <span key={i}>{day}</span> : <span key={i}></span>
            )}
          </div>

          {/* Grid */}
          <div className="flex gap-[3px]">
            {weeks.map((week, i) => (
              <div key={i} className="flex flex-col gap-[3px]">
                {week.map((day, j) => (
                  <div
                    key={j}
                    title={
                      day.date
                        ? `${day.date.toDateString()} - ${day.value} activities`
                        : ""
                    }
                    className={`w-[13px] h-[13px] rounded-xs  ${
                      day.date ? getColor(day.value) : "bg-transparent"
                    } hover:ring-1 hover:ring-white/30 transition`}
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