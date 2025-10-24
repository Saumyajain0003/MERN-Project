import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  CircularProgress,
  Box,
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { getStats } from '../../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getStats();
        const formattedStats = {
          workouts: response.data.labels.map((label, index) => ({
            date: label,
            duration: response.data.workouts[index]
          })),
          calories: response.data.labels.map((label, index) => ({
            date: label,
            amount: response.data.calories[index]
          })),
          sleep: response.data.labels.map((label, index) => ({
            date: label,
            duration: response.data.sleep[index]
          }))
        };
        setStats(formattedStats);
        setLoading(false);
      } catch (err) {
        console.error('Stats error:', err);
        setError(err.response?.data?.message || 'Failed to fetch statistics');
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
      >
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
        Your Fitness Dashboard
      </Typography>
      <Grid container spacing={3}>
        {/* Summary Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              textAlign: 'center',
              background: 'linear-gradient(45deg, #2196f3 30%, #21cbf3 90%)',
              color: 'white',
            }}
          >
            <Typography variant="h6">Total Workouts</Typography>
            <Typography variant="h4">{stats?.workouts?.length || 0}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              textAlign: 'center',
              background: 'linear-gradient(45deg, #ff4081 30%, #ff79b0 90%)',
              color: 'white',
            }}
          >
            <Typography variant="h6">Calories Today</Typography>
            <Typography variant="h4">
              {stats?.calories?.[stats.calories.length - 1]?.amount || 0}
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              textAlign: 'center',
              background: 'linear-gradient(45deg, #4caf50 30%, #81c784 90%)',
              color: 'white',
            }}
          >
            <Typography variant="h6">Sleep Score</Typography>
            <Typography variant="h4">
              {stats?.sleep?.[stats.sleep.length - 1]?.duration || 0}hrs
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              textAlign: 'center',
              background: 'linear-gradient(45deg, #9c27b0 30%, #ba68c8 90%)',
              color: 'white',
            }}
          >
            <Typography variant="h6">Weekly Goal</Typography>
            <Typography variant="h4">75%</Typography>
          </Paper>
        </Grid>

        {/* Charts */}
        <Grid item xs={12} md={6}>
          <Paper 
            sx={{ 
              p: 3,
              height: '100%',
              transition: 'transform 0.3s ease-in-out',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: 3,
              }
            }}
          >
            <Typography variant="h6" gutterBottom>
              Workout Progress
            </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats?.workouts || []} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis 
                dataKey="date" 
                stroke="#666"
                tick={{ fill: '#666' }}
                tickLine={{ stroke: '#666' }}
              />
              <YAxis 
                stroke="#666"
                tick={{ fill: '#666' }}
                tickLine={{ stroke: '#666' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="duration"
                stroke="#2196f3"
                strokeWidth={2}
                dot={{ stroke: '#2196f3', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#2196f3', strokeWidth: 2 }}
                name="Duration (min)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper 
          sx={{ 
            p: 3,
            height: '100%',
            transition: 'transform 0.3s ease-in-out',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: 3,
            }
          }}
        >
          <Typography variant="h6" gutterBottom>
            Calorie Intake
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats?.calories || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis 
                dataKey="date" 
                stroke="#666"
                tick={{ fill: '#666' }}
                tickLine={{ stroke: '#666' }}
              />
              <YAxis 
                stroke="#666"
                tick={{ fill: '#666' }}
                tickLine={{ stroke: '#666' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#ff4081"
                strokeWidth={2}
                dot={{ stroke: '#ff4081', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#ff4081', strokeWidth: 2 }}
                name="Calories"
              />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
      <Grid item xs={12}>
        <Paper 
          sx={{ 
            p: 3,
            height: '100%',
            transition: 'transform 0.3s ease-in-out',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: 3,
            }
          }}
        >
          <Typography variant="h6" gutterBottom>
            Sleep Pattern
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats?.sleep || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis 
                dataKey="date" 
                stroke="#666"
                tick={{ fill: '#666' }}
                tickLine={{ stroke: '#666' }}
              />
              <YAxis 
                stroke="#666"
                tick={{ fill: '#666' }}
                tickLine={{ stroke: '#666' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="duration"
                stroke="#4caf50"
                strokeWidth={2}
                dot={{ stroke: '#4caf50', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#4caf50', strokeWidth: 2 }}
                name="Hours"
              />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
    </Grid>
    </Box>
  );
};

export default Dashboard;