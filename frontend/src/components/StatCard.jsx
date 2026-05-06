const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className="bg-slate-800/60 border border-slate-700 p-5 rounded-xl flex items-center justify-between">
      
      {/* Text Section */}
      <div>
        <p className="text-slate-400 text-xs tracking-widest uppercase">
          {title}
        </p>

        <h2 className="text-2xl font-semibold mt-2 tracking-tight">
          {value}
        </h2>
      </div>

      {/* Icon Section */}
      <div className={`text-xl ${color} bg-slate-700/40 p-3 rounded-lg`}>
        {icon}
      </div>

    </div>
  );
};

export default StatCard;