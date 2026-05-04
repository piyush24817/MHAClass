import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchDailyTasks, completeTask, getProfile } from '../services/api';
import HeroCard from '../components/HeroCard';
import TaskCard from '../components/TaskCard';

const Dashboard = () => {
  const { token, user, setUser } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState('Loading missions...');

  useEffect(() => {
    const loadDaily = async () => {
      try {
        const data = await fetchDailyTasks(token);
        setTasks(data.tasks);
      } catch (error) {
        setStatus('Failed to load missions.');
      }
    };
    if (token) loadDaily();
  }, [token]);

  const handleComplete = async (taskId) => {
    try {
      const data = await completeTask(token, taskId);
      setStatus('Task completed! XP awarded.');
      const profile = await getProfile(token);
      setUser(profile.user);
    } catch (error) {
      setStatus('Could not complete task.');
    }
  };

  if (!user) {
    return <div className="text-center text-slate-300">Loading your hero profile...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <HeroCard hero={user.hero} />
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Daily missions</h2>
          <p className="mt-2 text-sm text-slate-400">Complete tasks that match your hero ability.</p>
          <div className="mt-6 space-y-4">
            {tasks.length ? tasks.map((task) => (
              <TaskCard key={task.id} task={task} onComplete={handleComplete} />
            )) : <p className="text-slate-400">{status}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
