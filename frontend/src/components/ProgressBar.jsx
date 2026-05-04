const ProgressBar = ({ label, value, max, accent = 'from-neon to-sky-400' }) => {
  const percent = max ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="rounded-3xl bg-white/5 p-4">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>{label}</span>
        <span>{value}/{max}</span>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
        <div className={`h-full rounded-full bg-gradient-to-r ${accent}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default ProgressBar;
