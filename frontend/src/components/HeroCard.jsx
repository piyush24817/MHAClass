const HeroCard = ({ hero }) => {
  const threshold = 100 + hero.level * 30;
  const progress = Math.min((hero.xp / threshold) * 100, 100);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-white">{hero.name}</h2>
          <p className="text-sm uppercase tracking-[0.2em] text-neon/80">Ability: {hero.ability}</p>
        </div>
        <div className="rounded-3xl bg-slate-950 px-4 py-3 text-right text-sm text-slate-300">
          <p>Level</p>
          <p className="mt-1 text-3xl font-semibold text-white">{hero.level}</p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between text-sm text-slate-300">
          <span>XP Progress</span>
          <span>{hero.xp}/{threshold}</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-neon to-sky-400 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
};

export default HeroCard;
