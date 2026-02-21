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
import AnimateButton from "../../ui-component/extended/AnimateButton";
import ReusableInput from "../../ui-component/ReusableInput";
import catalogApi from "../../api/catalog";

const Transition = React.forwardRef((props, ref) => (
    <Slide direction="up" ref={ref} {...props} />
));

export default function CategoryForm({ open, onClose, onSuccess, initialData }) {
    const [formData, setFormData] = useState({
        name: '',
        description: ''
    });
    const theme = useTheme();
    const isMobileMd = useMediaQuery(theme.breakpoints.down("md"));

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
                await catalogApi.updateCategory(initialData.id, formData);
                alert("Category updated successfully!");
            } else {
                await catalogApi.createCategory(formData);
                alert("Category created successfully!");
            }
            onSuccess();
            onClose();
        } catch (error) {
            console.error("Error saving category:", error);
            alert("Failed to save category.");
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
                <Typography variant="h4">{initialData ? "Edit Category" : "Add Category"}</Typography>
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
                    // color="#cec9d8"
                    background="#cec9d8"
                >
                    Submit
                </Button>
            </DialogActions>
        </Dialog>
    );
}
