import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchLeaderboard } from '../services/api';

const Leaderboard = () => {
  const { token } = useAuth();
  const [board, setBoard] = useState([]);
  const [status, setStatus] = useState('Loading leaderboard...');

  useEffect(() => {
    const loadBoard = async () => {
      try {
        const data = await fetchLeaderboard(token);
        setBoard(data.leaderboard);
      } catch (error) {
        setStatus('Could not load leaderboard.');
      }
    };
    loadBoard();
  }, [token]);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white">Leaderboard</h1>
            <p className="mt-2 text-slate-400">See the top heroes climbing the ranks.</p>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-4">
          {board.length ? (
            <div className="space-y-3">
              {board.map((hero, index) => (
                <div key={hero.email} className="grid gap-3 rounded-3xl bg-white/5 px-4 py-4 text-slate-300 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                  <div className="text-lg font-semibold text-white">#{index + 1}</div>
                  <div>
                    <p className="font-semibold text-white">{hero.name}</p>
                    <p className="text-sm text-slate-400">{hero.ability}</p>
                  </div>
                  <div className="text-right text-sm text-slate-300">
                    <p>Level {hero.level}</p>
                    <p>{hero.xp} XP</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-black/30 p-8 text-center text-slate-400">{status}</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Leaderboard;
