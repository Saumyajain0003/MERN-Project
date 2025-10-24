import React, { useState } from 'react';
import {
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  CircularProgress,
} from '@mui/material';
import axios from 'axios';

const WorkoutForm = () => {
  const [formData, setFormData] = useState({
    type: '',
    duration: '',
    intensity: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5001/api/workouts', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccess(true);
      setFormData({ type: '', duration: '', intensity: '', notes: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add workout');
    }
    setLoading(false);
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Log Workout
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Workout Type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          fullWidth
          label="Duration (minutes)"
          name="duration"
          type="number"
          value={formData.duration}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          fullWidth
          label="Intensity (1-10)"
          name="intensity"
          type="number"
          value={formData.intensity}
          onChange={handleChange}
          margin="normal"
          required
          inputProps={{ min: 1, max: 10 }}
        />
        <TextField
          fullWidth
          label="Notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          margin="normal"
          multiline
          rows={4}
        />
        {error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}
        {success && (
          <Typography color="success.main" sx={{ mt: 2 }}>
            Workout logged successfully!
          </Typography>
        )}
        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 3 }}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : 'Log Workout'}
        </Button>
      </Box>
    </Paper>
  );
};

export default WorkoutForm;