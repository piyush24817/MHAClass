import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const attachToken = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const signupUser = async (payload) => {
  const response = await api.post('/auth/signup', payload);
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await api.post('/auth/login', payload);
  return response.data;
};

export const getProfile = async (token) => {
  const response = await api.get('/user/profile', attachToken(token));
  return response.data;
};

export const fetchDailyTasks = async (token) => {
  const response = await api.get('/tasks/daily', attachToken(token));
  return response.data;
};

export const fetchAllTasks = async (token) => {
  const response = await api.get('/tasks/all', attachToken(token));
  return response.data;
};

export const completeTask = async (token, taskId) => {
  const response = await api.post('/tasks/complete', { taskId }, attachToken(token));
  return response.data;
};

export const fetchLeaderboard = async (token) => {
  const response = await api.get('/leaderboard', attachToken(token));
  return response.data;
};

export const restartGoal = async (token) => {
  const response = await api.post('/user/restart', {}, attachToken(token));
  return response.data;
};

export const sendTrackerEvent = async (token, payload) => {
  const response = await api.post('/tracker/event', payload, attachToken(token));
  return response.data;
};

export const fetchRecentTrackerEvents = async (token) => {
  const response = await api.get('/tracker/recent', attachToken(token));
  return response.data;
};
