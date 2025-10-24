import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';

const DashboardStats = () => {
  // Sample data - replace with actual data from your backend
  const workoutData = [
    { name: 'Mon', duration: 45 },
    { name: 'Tue', duration: 30 },
    { name: 'Wed', duration: 60 },
    { name: 'Thu', duration: 45 },
    { name: 'Fri', duration: 50 },
    { name: 'Sat', duration: 75 },
    { name: 'Sun', duration: 0 },
  ];

  const caloriesData = [
    { name: 'Mon', calories: 2200 },
    { name: 'Tue', calories: 2100 },
    { name: 'Wed', calories: 2300 },
    { name: 'Thu', calories: 2150 },
    { name: 'Fri', calories: 2400 },
    { name: 'Sat', calories: 2600 },
    { name: 'Sun', calories: 2000 },
  ];

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h4" gutterBottom>
          Weekly Overview
        </Typography>
      </Grid>
      
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Workout Duration (minutes)
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={workoutData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="duration" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Daily Calories
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={caloriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="calories" 
                stroke="#82ca9d" 
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default DashboardStats;