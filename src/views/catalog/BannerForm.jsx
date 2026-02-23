import React, { useState, useEffect } from "react";
import {
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Grid,
    Typography,
    Slide,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ReusableInput from "../../ui-component/ReusableInput";
import catalogApi from "../../api/catalog";

const Transition = React.forwardRef((props, ref) => (
    <Slide direction="up" ref={ref} {...props} />
));

export default function BannerForm({ open, onClose, onSuccess, initialData }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        imageUrls: [''],
        isActive: true
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || '',
                description: initialData.description || '',
                imageUrls: Array.isArray(initialData.imageUrls) && initialData.imageUrls.length > 0 
                    ? initialData.imageUrls 
                    : [''],
                isActive: initialData.isActive !== undefined ? initialData.isActive : true
            });
        } else {
            setFormData({
                title: '',
                description: '',
                imageUrls: [''],
                isActive: true
            });
        }
    }, [initialData, open]);

    const handleChange = (name, value) => {
        setFormData({ ...formData, [name]: value });
    };

    const handleImageUrlChange = (index, value) => {
        const updatedUrls = [...formData.imageUrls];
        updatedUrls[index] = value;
        setFormData({ ...formData, imageUrls: updatedUrls });
    };

    const handleAddImageUrl = () => {
        setFormData({ ...formData, imageUrls: [...formData.imageUrls, ''] });
    };

    const handleRemoveImageUrl = (index) => {
        const updatedUrls = formData.imageUrls.filter((_, i) => i !== index);
        // Keep at least one input field
        setFormData({ 
            ...formData, 
            imageUrls: updatedUrls.length > 0 ? updatedUrls : [''] 
        });
    };

    const handleSubmit = async () => {
        if (!formData.title) {
            alert("Please enter a title");
            return;
        }

        // Filter out empty image URLs
        const filteredImageUrls = formData.imageUrls.filter(url => url.trim() !== '');

        try {
            const payload = {
                title: formData.title,
                description: formData.description,
                imageUrls: filteredImageUrls,
                isActive: formData.isActive
            };

            if (initialData && initialData.id) {
                await catalogApi.updateBanner(initialData.id, payload);
                alert("Banner updated successfully!");
            } else {
                await catalogApi.createBanner(payload);
                alert("Banner created successfully!");
            }
            onSuccess();
            onClose();
        } catch (error) {
            console.error("Error saving banner:", error);
            alert("Failed to save banner.");
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            TransitionComponent={Transition}
            maxWidth="sm"
            fullWidth
            keepMounted
        >
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="h4">
                    {initialData ? "Edit Banner" : "Add Banner"}
                </Typography>
                <IconButton onClick={onClose}>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <ReusableInput
                            name="title"
                            label="Title"
                            type="text"
                            value={formData.title}
                            onChange={(value) => handleChange('title', value)}
                            required
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <ReusableInput
                            name="description"
                            label="Description"
                            type="text"
                            value={formData.description}
                            onChange={(value) => handleChange('description', value)}
                            inputProps={{ multiline: true, rows: 3 }}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <Typography variant="subtitle1" sx={{ mb: 1 }}>
                            Image URLs
                        </Typography>
                        {formData.imageUrls.map((url, index) => (
                            <Grid container spacing={1} key={index} sx={{ mb: 1 }}>
                                <Grid item xs={10}>
                                    <ReusableInput
                                        name={`imageUrl-${index}`}
                                        label={`Image URL ${index + 1}`}
                                        type="text"
                                        value={url}
                                        onChange={(value) => handleImageUrlChange(index, value)}
                                    />
                                </Grid>
                                <Grid item xs={2} sx={{ display: 'flex', alignItems: 'center' }}>
                                    {formData.imageUrls.length > 1 && (
                                        <Button
                                            size="small"
                                            color="error"
                                            onClick={() => handleRemoveImageUrl(index)}
                                        >
                                            Remove
                                        </Button>
                                    )}
                                </Grid>
                            </Grid>
                        ))}
                        <Button
                            size="small"
                            variant="outlined"
                            onClick={handleAddImageUrl}
                            sx={{ mt: 1 }}
                        >
                            Add Image URL
                        </Button>
                    </Grid>
                    <Grid item xs={12}>
                        <ReusableInput
                            name="isActive"
                            label="Active"
                            type="checkbox"
                            value={formData.isActive}
                            onChange={(value) => handleChange('isActive', value)}
                        />
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!formData.title}
                    background="#cec9d8"
                >
                    Submit
                </Button>
            </DialogActions>
        </Dialog>
    );
}
