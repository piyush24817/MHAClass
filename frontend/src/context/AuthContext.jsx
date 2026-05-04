import { createContext, useContext, useEffect, useState } from 'react';
import { loginUser, signupUser, getProfile } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('heroquest_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('heroquest_token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) return;
    const fetchProfile = async () => {
      try {
        const data = await getProfile(token);
        setUser(data.user);
        localStorage.setItem('heroquest_user', JSON.stringify(data.user));
      } catch (err) {
        setError(err.message || 'Unable to load profile');
      }
    };
    fetchProfile();
  }, [token]);

  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const data = await loginUser(credentials);
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('heroquest_token', data.token);
      localStorage.setItem('heroquest_user', JSON.stringify(data.user));
      return true;
    } catch (err) {
      setError(err.message || 'Login failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const data = await signupUser(payload);
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('heroquest_token', data.token);
      localStorage.setItem('heroquest_user', JSON.stringify(data.user));
      return true;
    } catch (err) {
      setError(err.message || 'Signup failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('heroquest_token');
    localStorage.removeItem('heroquest_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, signup, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
