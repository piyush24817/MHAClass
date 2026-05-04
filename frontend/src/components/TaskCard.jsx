const TaskCard = ({ task, onComplete }) => {
  const handleClick = () => {
    if (!onComplete) return;
    onComplete(task.id);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-neon/40 hover:bg-white/10">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold text-white">{task.title}</h3>
          <p className="mt-2 text-sm text-slate-400">{task.description}</p>
        </div>
        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.15em] text-slate-300">
          {task.difficulty}
        </span>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <span className="text-sm text-slate-300">XP +{task.xp}</span>
        <button
          onClick={handleClick}
          className="rounded-2xl bg-neon px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          disabled={!onComplete}
        >
          Complete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
