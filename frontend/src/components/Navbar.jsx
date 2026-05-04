import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navClasses = ({ isActive }) =>
  `rounded-xl px-3 py-2 transition-colors duration-200 ${isActive ? 'bg-neon/20 text-neon' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`;

const Navbar = () => {
  const { logout, user } = useAuth();

  return (
    <header className="border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <span className="text-lg font-semibold tracking-wide text-neon">HeroQuest</span>
          <p className="text-sm text-slate-400">Your gamified self-improvement journey</p>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navClasses}>Dashboard</NavLink>
          <NavLink to="/missions" className={navClasses}>Missions</NavLink>
          <NavLink to="/tracker" className={navClasses}>Tracker</NavLink>
          <NavLink to="/profile" className={navClasses}>Profile</NavLink>
          <NavLink to="/leaderboard" className={navClasses}>Leaderboard</NavLink>
          <button onClick={logout} className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white transition hover:bg-slate-700">
            Sign out
          </button>
        </div>
        <div className="md:hidden text-slate-300">{user?.hero?.name}</div>
      </div>
    </header>
  );
};

export default Navbar;
