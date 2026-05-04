import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { restartGoal } from '../services/api';
import ProgressBar from '../components/ProgressBar';

const Profile = () => {
  const { user, token, setUser } = useAuth();
  const [status, setStatus] = useState(null);
  const [restarting, setRestarting] = useState(false);

  if (!user) {
    return <div className="text-center text-slate-300">Loading profile...</div>;
  }
  const hero = user.hero;
  const threshold = 100 + hero.level * 30;

  const handleRestart = async () => {
    const confirmed = window.confirm('Restarting your goal will reset hero level, XP, achievements, and history. Continue?');
    if (!confirmed) return;

    setRestarting(true);
    setStatus(null);
    try {
      const data = await restartGoal(token);
      setUser(data.user);
      setStatus('Goal restarted successfully. Your progress has been reset.');
    } catch (error) {
      setStatus('Unable to restart the goal. Please try again later.');
    } finally {
      setRestarting(false);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white">Profile</h1>
            <p className="mt-2 text-slate-400">Overview of your achievements and training history.</p>
          </div>
          <button
            type="button"
            onClick={handleRestart}
            disabled={restarting}
            className="rounded-full bg-neon px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-neon/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {restarting ? 'Restarting...' : 'Restart Goal'}
          </button>
        </div>
        {status && (
          <div className="mt-4 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-200">
            {status}
          </div>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-slate-950 p-5 text-slate-200">
            <h3 className="text-sm uppercase tracking-[0.2em] text-neon/80">Hero</h3>
            <p className="mt-4 text-2xl font-semibold text-white">{hero.name}</p>
            <p className="mt-2 text-sm text-slate-400">Ability: {hero.ability}</p>
          </div>

          <div className="rounded-3xl bg-slate-950 p-5 text-slate-200">
            <h3 className="text-sm uppercase tracking-[0.2em] text-neon/80">Stats</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p>Level: <span className="text-white">{hero.level}</span></p>
              <p>XP: <span className="text-white">{hero.xp}</span></p>
              <p>Next level: <span className="text-white">{threshold - hero.xp} XP</span></p>
            </div>
          </div>

          <ProgressBar label="Progress to next level" value={hero.xp} max={threshold} />
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-white">Achievements</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {user.achievements.length ? user.achievements.map((achievement, index) => (
            <div key={index} className="rounded-3xl bg-slate-950 p-4 text-sm text-slate-300">{achievement}</div>
          )) : (
            <p className="text-slate-400">Complete missions to earn achievements.</p>
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-white">History</h2>
        <div className="mt-4 space-y-3 text-slate-300">
          {user.history.length ? user.history.map((entry, index) => (
            <div key={index} className="rounded-3xl border border-white/10 bg-slate-950 p-4">
              <p className="font-semibold text-white">{entry.task}</p>
              <p className="text-sm text-slate-400">+{entry.xp} XP • {new Date(entry.completedAt).toLocaleDateString()}</p>
            </div>
          )) : <p className="text-slate-400">No completed missions yet.</p>}
        </div>
      </section>
    </div>
  );
};

export default Profile;
