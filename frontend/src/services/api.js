import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Authentication APIs
export const login = (credentials) => api.post('/auth/login', credentials);
export const register = (userData) => api.post('/auth/register', userData);
export const getProfile = () => api.get('/users/profile');

// Workout APIs
export const createWorkout = (workoutData) => api.post('/workouts', workoutData);
export const getWorkouts = () => api.get('/workouts');
export const updateWorkout = (id, workoutData) => api.put(`/workouts/${id}`, workoutData);
export const deleteWorkout = (id) => api.delete(`/workouts/${id}`);
export const getWorkoutStats = () => api.get('/workouts/stats');

// Calorie APIs
export const createCalorieEntry = (calorieData) => api.post('/calories', calorieData);
export const getCalorieEntries = () => api.get('/calories');
export const updateCalorieEntry = (id, calorieData) => api.put(`/calories/${id}`, calorieData);
export const deleteCalorieEntry = (id) => api.delete(`/calories/${id}`);

// Sleep APIs
export const createSleepEntry = (sleepData) => api.post('/sleep', sleepData);
export const getSleepEntries = () => api.get('/sleep');
export const updateSleepEntry = (id, sleepData) => api.put(`/sleep/${id}`, sleepData);
export const deleteSleepEntry = (id) => api.delete(`/sleep/${id}`);

// Stats APIs
export const getStats = () => api.get('/stats/daily');  // Default to daily stats