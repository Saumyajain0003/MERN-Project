import React, { useState, useEffect } from 'react';
import { Plus, TrendingUp, Dumbbell, Flame, Target, Calendar, Activity, BarChart3, Home } from 'lucide-react';
import WorkoutTracker from './workout/WorkoutTracker';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { createWorkout, getWorkouts } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const FitnessTracker = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [workouts, setWorkouts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'cardio',
    duration: '',
    caloriesBurned: '',
    date: new Date().toISOString().split('T')[0]
  });
  const { user } = useAuth();

  const workoutTypes = [
    { value: 'cardio', label: 'Cardio', icon: Activity, color: '#3b82f6' },
    { value: 'strength', label: 'Strength', icon: Dumbbell, color: '#8b5cf6' },
    { value: 'yoga', label: 'Yoga', icon: Target, color: '#10b981' },
    { value: 'hiit', label: 'HIIT', icon: Activity, color: '#ef4444' },
    { value: 'swimming', label: 'Swimming', icon: Activity, color: '#06b6d4' },
    { value: 'cycling', label: 'Cycling', icon: Activity, color: '#f59e0b' },
  ];

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      const response = await getWorkouts();
      setWorkouts(response.data);
    } catch (err) {
      console.error('Error fetching workouts:', err);
    }
  };

  const addWorkout = async () => {
    if (!formData.duration || !formData.caloriesBurned) return;
    
    try {
      await createWorkout({
        ...formData,
        duration: parseInt(formData.duration),
        caloriesBurned: parseInt(formData.caloriesBurned)
      });
      
      await fetchWorkouts();
      setFormData({
        type: 'cardio',
        duration: '',
        caloriesBurned: '',
        date: new Date().toISOString().split('T')[0]
      });
      setShowAddForm(false);
    } catch (err) {
      console.error('Error adding workout:', err);
    }
  };

  const totalWorkouts = workouts.length;
  const totalCalories = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const totalMinutes = workouts.reduce((sum, w) => sum + w.duration, 0);
  const avgCalories = totalWorkouts > 0 ? Math.round(totalCalories / totalWorkouts) : 0;

  const getWorkoutIcon = (type) => {
    const workout = workoutTypes.find(w => w.value === type);
    return workout ? workout.icon : Activity;
  };

  // Chart data preparation functions
  const getLast7DaysData = () => {
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayWorkouts = workouts.filter(w => w.date.split('T')[0] === dateStr);
      const totalCals = dayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
      const totalMins = dayWorkouts.reduce((sum, w) => sum + w.duration, 0);
      
      last7Days.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        calories: totalCals,
        duration: totalMins
      });
    }
    return last7Days;
  };

  const getWorkoutTypeData = () => {
    const typeCount = {};
    workouts.forEach(w => {
      typeCount[w.type] = (typeCount[w.type] || 0) + 1;
    });
    return Object.keys(typeCount).map(type => ({
      name: type.charAt(0).toUpperCase() + type.slice(1),
      value: typeCount[type],
      color: workoutTypes.find(wt => wt.value === type)?.color || '#6b7280'
    }));
  };

  const getCaloriesByType = () => {
    const typeCalories = {};
    workouts.forEach(w => {
      typeCalories[w.type] = (typeCalories[w.type] || 0) + w.caloriesBurned;
    });
    return Object.keys(typeCalories).map(type => ({
      name: type.charAt(0).toUpperCase() + type.slice(1),
      calories: typeCalories[type]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Dumbbell className="text-indigo-600" size={32} />
              <span className="text-2xl font-bold text-gray-800">Fitness Tracker</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Home size={20} />
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('statistics')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'statistics'
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <BarChart3 size={20} />
                Statistics
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {activeTab === 'dashboard' ? (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">Total Workouts</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{totalWorkouts}</p>
                  </div>
                  <TrendingUp className="text-indigo-500" size={32} />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">Total Calories</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{totalCalories}</p>
                  </div>
                  <Flame className="text-orange-500" size={32} />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">Total Minutes</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{totalMinutes}</p>
                  </div>
                  <Activity className="text-green-500" size={32} />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">Avg Calories</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{avgCalories}</p>
                  </div>
                  <Target className="text-purple-500" size={32} />
                </div>
              </div>
            </div>

            {/* Workout Tracker Component */}
            <div className="mt-8">
              <WorkoutTracker />
            </div>
          </div>
        ) : (
          <div className="py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Workout Type Distribution */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Workout Type Distribution</h3>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={getWorkoutTypeData()}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={150}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {getWorkoutTypeData().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Calories by Workout Type */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Calories by Workout Type</h3>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={getCaloriesByType()}
                        dataKey="calories"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={150}
                        label={({ name, value }) => `${name} (${value} cal)`}
                      >
                        {getCaloriesByType().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={workoutTypes.find(w => w.value.toLowerCase() === entry.name.toLowerCase())?.color || '#6b7280'} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Weekly Progress */}
              <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Weekly Progress</h3>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={getLast7DaysData()}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                      <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                      <Tooltip />
                      <Legend />
                      <Bar yAxisId="left" dataKey="calories" name="Calories" fill="#8884d8" />
                      <Bar yAxisId="right" dataKey="duration" name="Duration (min)" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FitnessTracker;