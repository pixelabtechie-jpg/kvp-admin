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
    Box
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ReusableInput from "../../ui-component/ReusableInput";
import catalogApi from "../../api/catalog";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const Transition = React.forwardRef((props, ref) => (
    <Slide direction="up" ref={ref} {...props} />
));

export default function BannerForm({ open, onClose, onSuccess, initialData }) {

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        imageUrls: [],
        isActive: true
    });

    const [selectedFiles, setSelectedFiles] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);

    // Load initial data
    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || '',
                description: initialData.description || '',
                imageUrls: initialData.imageUrls || [],
                isActive: initialData.isActive ?? true
            });
            setPreviewImages(initialData.imageUrls || []);
        } else {
            setFormData({
                title: '',
                description: '',
                imageUrls: [],
                isActive: true
            });
            setSelectedFiles([]);
            setPreviewImages([]);
        }
    }, [initialData, open]);

    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // ✅ Handle file selection + preview
    const handleFileChange = (event) => {
        const files = Array.from(event.target.files);
        if (!files.length) return;

        setSelectedFiles(prev => [...prev, ...files]);

        const previews = files.map(file => URL.createObjectURL(file));
        setPreviewImages(prev => [...prev, ...previews]);
    };

    // ✅ Remove image (preview + file)
    const handleRemoveImage = (index) => {
        setPreviewImages(prev => prev.filter((_, i) => i !== index));
        setSelectedFiles(prev => prev.filter((_, i) => i !== index));
        setFormData(prev => ({
            ...prev,
            imageUrls: prev.imageUrls.filter((_, i) => i !== index)
        }));
    };

    // ✅ Submit
    const handleSubmit = async () => {
        if (!formData.title) {
            alert("Please enter a title");
            return;
        }

        try {
            let uploadedImageUrls = '';

            if (selectedFiles.length > 0) {
                const uploadData = new FormData();
                selectedFiles.forEach(file => {
                    uploadData.append("file", file);
                });

               
                const uploadResponse = await catalogApi.uploadImage(uploadData);
                // 🔥 Adjust according to your API response
                uploadedImageUrls = uploadResponse?.data?.url || "";
            }

            const finalImageUrls = [
                ...formData.imageUrls,
            ];
            if(uploadedImageUrls){
                finalImageUrls.push(uploadedImageUrls)
            }
            const payload = {
                title: formData.title,
                description: formData.description,
                imageUrls: finalImageUrls,
                isActive: formData.isActive
            };

            if (initialData?.id) {
                await catalogApi.updateBanner(initialData.id, payload);
                alert("Banner updated successfully!");
            } else {
                await catalogApi.createBanner(payload);
                alert("Banner created successfully!");
            }

            onSuccess();
            onClose();

        } catch (error) {
            console.error(error);
            alert("Failed to save banner.");
        }
    };

    return (
        <Dialog open={open} onClose={onClose} TransitionComponent={Transition} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="h6">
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
                            value={formData.title}
                            onChange={(value) => handleChange('title', value)}
                            required
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <ReusableInput
                            name="description"
                            label="Description"
                            value={formData.description}
                            onChange={(value) => handleChange('description', value)}
                            inputProps={{ multiline: true, rows: 3 }}
                        />
                    </Grid>

                    {/* Upload Button */}
                    <Grid item xs={12}>
                        <Button
                            variant="contained"
                            component="label"
                            startIcon={<CloudUploadIcon />}
                            sx={{ background: '#5e35b1', '&:hover': { background: '#4527a0' } }}
                        >
                            Upload Images
                            <input
                                type="file"
                                hidden
                                accept="image/*"
                                multiple
                                onChange={handleFileChange}
                            />
                        </Button>
                    </Grid>

                    {/* Preview Section */}
                    {previewImages.length > 0 && (
                        <Grid item xs={12}>
                            <Typography variant="subtitle2" sx={{ mb: 1 }}>
                                Image Preview
                            </Typography>

                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                {previewImages.map((img, index) => (
                                    <Box key={index} sx={{ position: 'relative' }}>
                                        <img
                                            src={img}
                                            alt="preview"
                                            style={{
                                                width: 120,
                                                height: 120,
                                                objectFit: 'cover',
                                                borderRadius: 8,
                                                border: '1px solid #ddd'
                                            }}
                                        />
                                        <Button
                                            size="small"
                                            color="error"
                                            onClick={() => handleRemoveImage(index)}
                                            sx={{
                                                position: 'absolute',
                                                top: -10,
                                                right: -10,
                                                minWidth: 20,
                                                padding: 0
                                            }}
                                        >
                                            ✕
                                        </Button>
                                    </Box>
                                ))}
                            </Box>
                        </Grid>
                    )}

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
                <Button variant="contained" onClick={handleSubmit}>
                    Submit
                </Button>
            </DialogActions>
        </Dialog>
    );
}