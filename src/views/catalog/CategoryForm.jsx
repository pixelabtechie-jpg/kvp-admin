import React, { useState, useEffect } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Grid, Typography, Slide, Box } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ReusableInput from '../../ui-component/ReusableInput';
import catalogApi from '../../api/catalog';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const Transition = React.forwardRef((props, ref) => <Slide direction="up" ref={ref} {...props} />);

export default function CategoryForm({ open, onClose, onSuccess, initialData }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: ''
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const formFields = [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      required: true,
      grid: { xs: 12 }
    },
    {
      name: 'description',
      label: 'Description',
      type: 'text',
      required: false,
      grid: { xs: 12 }
    }
  ];

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
        imageUrl: initialData.imageUrl || initialData.image_url || ''
      });
      setSelectedFile(null);
      setPreviewImage(initialData.imageUrl || initialData.image_url || '');
    } else {
      setFormData({
        name: '',
        description: '',
        imageUrl: ''
      });
      setSelectedFile(null);
      setPreviewImage('');
    }
  }, [initialData, open]);

  const handleChange = (name, value) => setFormData({ ...formData, [name]: value });

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!formData.name) return;
    if (!initialData?.id && !selectedFile) {
      alert('Please upload a category image.');
      return;
    }

    try {
      setIsSaving(true);

      let imageUrl = formData.imageUrl || '';
      if (selectedFile) {
        const uploadData = new FormData();
        uploadData.append('file', selectedFile);

        const uploadResponse = await catalogApi.uploadImage(uploadData);
        imageUrl = uploadResponse?.data?.url || uploadResponse?.url || uploadResponse?.data?.imageUrl || '';
      }

      const payload = {
        name: formData.name,
        description: formData.description,
        imageUrl
      };

      if (initialData && initialData.id) {
        await catalogApi.updateCategory(initialData.id, payload);
        alert('Category updated successfully!');
      } else {
        await catalogApi.createCategory(payload);
        alert('Category created successfully!');
      }
      onSuccess();
      onClose();
    } catch {
      alert('Failed to save category.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} TransitionComponent={Transition} maxWidth="sm" fullWidth keepMounted>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4">{initialData ? 'Edit Category' : 'Add Category'}</Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={2}>
          {formFields.map((field) => (
            <Grid item {...field.grid} key={field.name}>
              <ReusableInput
                name={field.name}
                label={field.label}
                type={field.type}
                value={formData[field.name]}
                onChange={(value) => handleChange(field.name, value)}
                required={field.required}
              />
            </Grid>
          ))}

          <Grid item xs={12}>
            <Button
              variant="contained"
              component="label"
              startIcon={<CloudUploadIcon />}
              sx={{ background: '#5e35b1', '&:hover': { background: '#4527a0' } }}
            >
              {initialData ? 'Replace Image' : 'Upload Image'}
              <input type="file" hidden accept="image/*" onChange={handleFileChange} />
            </Button>
            {!initialData?.id && (
              <Typography variant="caption" sx={{ display: 'block', mt: 0.5, color: 'text.secondary' }}>
                Category requires a single image.
              </Typography>
            )}
          </Grid>

          {previewImage && (
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Image Preview
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ position: 'relative' }}>
                  <img
                    src={previewImage}
                    alt="preview"
                    style={{
                      width: 120,
                      height: 120,
                      objectFit: 'cover',
                      borderRadius: 8,
                      border: '1px solid #ddd'
                    }}
                  />
                </Box>
              </Box>
            </Grid>
          )}
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!formData.name || isSaving || (!initialData?.id && !selectedFile)}
          // color="#cec9d8"
          background="#cec9d8"
        >
          {isSaving ? 'Saving...' : 'Submit'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
