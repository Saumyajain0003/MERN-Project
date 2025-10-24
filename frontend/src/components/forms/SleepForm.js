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

const SleepForm = () => {
  const [formData, setFormData] = useState({
    duration: '',
    quality: '',
    date: new Date().toISOString().split('T')[0],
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
      await axios.post('http://localhost:5001/api/sleep', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccess(true);
      setFormData({
        duration: '',
        quality: '',
        date: new Date().toISOString().split('T')[0],
        notes: '',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to log sleep');
    }
    setLoading(false);
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Log Sleep
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Sleep Duration (hours)"
          name="duration"
          type="number"
          value={formData.duration}
          onChange={handleChange}
          margin="normal"
          required
          inputProps={{ step: 0.5 }}
        />
        <TextField
          fullWidth
          label="Sleep Quality (1-10)"
          name="quality"
          type="number"
          value={formData.quality}
          onChange={handleChange}
          margin="normal"
          required
          inputProps={{ min: 1, max: 10 }}
        />
        <TextField
          fullWidth
          label="Date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          margin="normal"
          required
          InputLabelProps={{
            shrink: true,
          }}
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
            Sleep logged successfully!
          </Typography>
        )}
        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 3 }}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : 'Log Sleep'}
        </Button>
      </Box>
    </Paper>
  );
};

export default SleepForm;