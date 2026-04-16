import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

// material-ui
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField,
  IconButton,
  Box,
  Chip,
  Paper,
  Typography
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';

// project imports
import catalogApi from 'api/catalog';

export default function AttributeForm({ open, onClose, onSuccess, initialData }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    
  });
  const [newValue, setNewValue] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
       
      });
    } else {
      setFormData({
        name: '',
        description: '',
       
      });
    }
    setNewValue('');
  }, [initialData, open]);

  const handleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddValue = () => {
    if (newValue.trim() && !formData.values.includes(newValue.trim())) {
      setFormData((prev) => ({
        ...prev,
        values: [...prev.values, newValue.trim()]
      }));
      setNewValue('');
    }
  };

  const handleDeleteValue = (valueToDelete) => {
    setFormData((prev) => ({
      ...prev,
      values: prev.values.filter(value => value !== valueToDelete)
    }));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddValue();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (initialData?.id) {
        // Update existing attribute
        await catalogApi.updateAttribute(initialData.id, formData);
        alert('Attribute updated successfully!');
      } else {
        // Create new attribute
        await catalogApi.createAttribute(formData);
        alert('Attribute created successfully!');
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error('Failed to save attribute', error);
      alert('Failed to save attribute');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initialData ? 'Edit Attribute' : 'Create Attribute'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Attribute Name"
                name="name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
                disabled={loading}
                helperText="e.g., Color, Size, Material"
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                multiline
                rows={3}
                disabled={loading}
                helperText="Describe what this attribute represents"
              />
            </Grid>

            {/* <Grid item xs={12}>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Attribute Values
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Add the possible values for this attribute (e.g., Red, Blue, Green for Color)
                </Typography>
                
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Add New Value"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={loading}
                    placeholder="Enter a value and press Enter"
                  />
                  <Button
                    startIcon={<AddIcon />}
                    onClick={handleAddValue}
                    disabled={!newValue.trim() || loading}
                    variant="outlined"
                  >
                    Add
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, minHeight: 40 }}>
                  {formData.values.length === 0 ? (
                    <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                      No values added yet
                    </Typography>
                  ) : (
                    formData.values.map((value, index) => (
                      <Chip
                        key={index}
                        label={value}
                        onDelete={() => handleDeleteValue(value)}
                        deleteIcon={<DeleteIcon />}
                        variant="outlined"
                        sx={{ 
                          '& .MuiChip-deleteIcon': { 
                            fontSize: '1rem',
                            color: 'text.secondary'
                          }
                        }}
                        disabled={loading}
                      />
                    ))
                  )}
                </Box>
              </Paper>
            </Grid> */}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            variant="contained" 
            disabled={loading || !formData.name }
          >
            {loading ? 'Saving...' : 'Save Attribute'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

AttributeForm.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSuccess: PropTypes.func.isRequired,
  initialData: PropTypes.object
};