import { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const abilities = ['Strength', 'Speed', 'Intelligence'];

const Signup = () => {
  const { signup, error, loading, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', heroName: '', ability: 'Strength' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      email: form.email,
      password: form.password,
      hero: { name: form.heroName, ability: form.ability },
    };
    const success = await signup(payload);
    if (success) navigate('/');
  };

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-bg px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl">
        <div className="mb-6 space-y-2 text-center">
          <h1 className="text-3xl font-semibold text-white">Begin your quest.</h1>
          <p className="text-slate-400">Create a hero and unlock daily missions.</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm text-slate-300">
            <span>Hero Name</span>
            <input
              type="text"
              name="heroName"
              value={form.heroName}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-neon/60"
              required
            />
          </label>

          <label className="block text-sm text-slate-300">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-neon/60"
              required
            />
          </label>

          <label className="block text-sm text-slate-300">
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-neon/60"
              required
            />
          </label>

          <label className="block text-sm text-slate-300">
            <span>Ability</span>
            <select
              name="ability"
              value={form.ability}
              onChange={handleChange}
              className="mt-2 w-full rounded-3xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-neon/60"
            >
              {abilities.map((ability) => (
                <option key={ability} value={ability}>{ability}</option>
              ))}
            </select>
          </label>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-3xl bg-neon px-4 py-3 text-base font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating hero...' : 'Create hero'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already a hero?{' '}
          <Link to="/login" className="text-neon underline decoration-neon/50 hover:text-white">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
