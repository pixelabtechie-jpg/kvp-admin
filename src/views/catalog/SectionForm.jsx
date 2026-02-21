import React, { useEffect, useState } from 'react';
import {
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Grid,
    Typography,
    Slide
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ReusableInput from '../../ui-component/ReusableInput';
import catalogApi from '../../api/catalog';

const Transition = React.forwardRef((props, ref) => (
    <Slide direction="up" ref={ref} {...props} />
));

export default function SectionForm({ open, onClose, onSuccess, initialData }) {
    const [formData, setFormData] = useState({
        name: '',
        isActive: true
    });

    const formFields = [
        {
            name: 'name',
            label: 'Name',
            type: 'text',
            required: true,
            grid: { xs: 12 }
        },
        {
            name: 'isActive',
            label: 'Active',
            type: 'checkbox',
            required: false,
            grid: { xs: 12 }
        }
    ];

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || '',
                isActive: Boolean(initialData.isActive)
            });
        } else {
            setFormData({
                name: '',
                isActive: true
            });
        }
    }, [initialData, open]);

    const handleChange = (name, value) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async () => {
        try {
            if (initialData?.id) {
                await catalogApi.updateSection(initialData.id, formData);
                alert('Section updated successfully!');
            } else {
                await catalogApi.createSection(formData);
                alert('Section created successfully!');
            }
            onSuccess();
            onClose();
        } catch (error) {
            console.error('Error saving section:', error);
            alert('Failed to save section.');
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
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h4">{initialData ? 'Edit Section' : 'Add Section'}</Typography>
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
                </Grid>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!formData.name}
                    background="#cec9d8"
                >
                    Submit
                </Button>
            </DialogActions>
        </Dialog>
    );
}
