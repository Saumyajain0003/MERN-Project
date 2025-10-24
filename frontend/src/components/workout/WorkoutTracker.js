import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
  Grid,
} from '@mui/material';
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
import { Plus } from 'lucide-react';
import { createWorkout, getWorkouts } from '../../services/api';
import { toast } from 'react-toastify';

const WorkoutTracker = () => {
  const [workouts, setWorkouts] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [newWorkout, setNewWorkout] = useState({
    type: 'cardio',
    duration: '',
    caloriesBurned: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const workoutTypes = [
    { value: 'cardio', label: 'Cardio' },
    { value: 'strength', label: 'Strength Training' },
    { value: 'yoga', label: 'Yoga' },
    { value: 'hiit', label: 'HIIT' },
    { value: 'swimming', label: 'Swimming' },
    { value: 'cycling', label: 'Cycling' }
  ];

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      const response = await getWorkouts();
      setWorkouts(response.data);
    } catch (error) {
      toast.error('Failed to fetch workouts');
    }
  };

  const handleAddWorkout = async () => {
    try {
      await createWorkout({
        ...newWorkout,
        duration: parseInt(newWorkout.duration),
        caloriesBurned: parseInt(newWorkout.caloriesBurned)
      });
      toast.success('Workout added successfully!');
      setOpenDialog(false);
      setNewWorkout({
        type: 'cardio',
        duration: '',
        caloriesBurned: '',
        date: new Date().toISOString().split('T')[0],
        notes: ''
      });
      fetchWorkouts();
    } catch (error) {
      toast.error('Failed to add workout');
    }
  };

  // Data processing for charts
  const processChartData = () => {
    const last7Days = [...Array(7)].map((_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const dayWorkouts = workouts.filter(w => w.date.split('T')[0] === date);
      return {
        date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        calories: dayWorkouts.reduce((sum, w) => sum + w.caloriesBurned, 0),
        duration: dayWorkouts.reduce((sum, w) => sum + w.duration, 0)
      };
    });
  };

  const chartData = processChartData();

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Workout Tracker
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<Plus />}
          onClick={() => setOpenDialog(true)}
        >
          Add Workout
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Calories Chart */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Calories Burned (Last 7 Days)
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="calories" fill="#8884d8" name="Calories Burned" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Duration Chart */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Workout Duration (Last 7 Days)
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="duration" 
                    stroke="#82ca9d" 
                    name="Minutes"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add Workout Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Add New Workout</DialogTitle>
        <DialogContent sx={{ minWidth: 400 }}>
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel>Workout Type</InputLabel>
            <Select
              value={newWorkout.type}
              label="Workout Type"
              onChange={(e) => setNewWorkout({ ...newWorkout, type: e.target.value })}
            >
              {workoutTypes.map((type) => (
                <MenuItem key={type.value} value={type.value}>
                  {type.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Duration (minutes)"
            type="number"
            value={newWorkout.duration}
            onChange={(e) => setNewWorkout({ ...newWorkout, duration: e.target.value })}
            sx={{ mt: 2 }}
          />

          <TextField
            fullWidth
            label="Calories Burned"
            type="number"
            value={newWorkout.caloriesBurned}
            onChange={(e) => setNewWorkout({ ...newWorkout, caloriesBurned: e.target.value })}
            sx={{ mt: 2 }}
          />

          <TextField
            fullWidth
            label="Date"
            type="date"
            value={newWorkout.date}
            onChange={(e) => setNewWorkout({ ...newWorkout, date: e.target.value })}
            sx={{ mt: 2 }}
            InputLabelProps={{ shrink: true }}
          />

          <TextField
            fullWidth
            label="Notes"
            multiline
            rows={3}
            value={newWorkout.notes}
            onChange={(e) => setNewWorkout({ ...newWorkout, notes: e.target.value })}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleAddWorkout} 
            variant="contained" 
            color="primary"
            disabled={!newWorkout.duration || !newWorkout.caloriesBurned}
          >
            Add Workout
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default WorkoutTracker;