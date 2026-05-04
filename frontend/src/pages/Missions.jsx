import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchAllTasks } from '../services/api';
import TaskCard from '../components/TaskCard';

const difficulties = ['easy', 'medium', 'hard'];

const Missions = () => {
  const { token } = useAuth();
  const [tasks, setTasks] = useState({});
  const [filter, setFilter] = useState('all');
  const [message, setMessage] = useState('Loading all missions...');

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await fetchAllTasks(token);
        setTasks(data.tasks);
      } catch (error) {
        setMessage('Unable to load missions');
      }
    };
    loadTasks();
  }, [token]);

  const items = useMemo(() => {
    return Object.values(tasks).flat().filter((task) => filter === 'all' || task.difficulty === filter);
  }, [tasks, filter]);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-white">Missions</h1>
            <p className="mt-2 text-slate-400">Filter missions by difficulty and discover tasks for every path.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`rounded-full px-4 py-2 text-sm transition ${filter === 'all' ? 'bg-neon text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
            >
              All
            </button>
            {difficulties.map((level) => (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`rounded-full px-4 py-2 text-sm transition ${filter === level ? 'bg-neon text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {items.length ? items.map((task) => (
          <TaskCard key={task.id} task={task} onComplete={() => {}} />
        )) : <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-slate-400">{message}</div>}
      </div>
    </div>
  );
};

export default Missions;
