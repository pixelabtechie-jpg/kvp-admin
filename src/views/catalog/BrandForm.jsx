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
    useMediaQuery,
    useTheme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ReusableInput from "../../ui-component/ReusableInput";
import catalogApi from "../../api/catalog";

const Transition = React.forwardRef((props, ref) => (
    <Slide direction="up" ref={ref} {...props} />
));

export default function BrandForm({ open, onClose, onSuccess, initialData }) {
    const [formData, setFormData] = useState({
        name: '',
        description: ''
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
                description: initialData.description || ''
            });
        } else {
            setFormData({
                name: '',
                description: ''
            });
        }
    }, [initialData, open]);

    const handleChange = (name, value) => setFormData({ ...formData, [name]: value });

    const handleSubmit = async () => {
        try {
            if (initialData && initialData.id) {
                await catalogApi.updateBrand(initialData.id, formData);
                alert("Brand updated successfully!");
            } else {
                await catalogApi.createBrand(formData);
                alert("Brand created successfully!");
            }
            onSuccess();
            onClose();
        } catch (error) {
            console.error("Error saving brand:", error);
            alert("Failed to save brand.");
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
                <Typography variant="h4">{initialData ? "Edit Brand" : "Add Brand"}</Typography>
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
                >
                    Submit
                </Button>
            </DialogActions>
        </Dialog>
    );
}
