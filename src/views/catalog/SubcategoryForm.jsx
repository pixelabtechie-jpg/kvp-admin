import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

// material-ui
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Grid
} from '@mui/material';

// project imports
import catalogApi from 'api/catalog';
import ReusableInput from 'ui-component/ReusableInput';

export default function SubcategoryForm({ open, onClose, onSuccess, initialData, categories }) {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        categoryId: ''
    });
    const [loading, setLoading] = useState(false);

    const formFields = [
        {
            name: 'categoryId',
            label: 'Category',
            type: 'select',
            required: true,
            options: categories?.map((category) => ({ value: category.id, label: category.name })) || [],
            grid: { xs: 12 }
        },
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
            inputProps: { multiline: true, rows: 3 },
            grid: { xs: 12 }
        }
    ];

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name || '',
                description: initialData.description || '',
                categoryId: initialData.categoryId || ''
            });
        } else {
            setFormData({
                name: '',
                description: '',
                categoryId: ''
            });
        }
    }, [initialData, open]);

    const handleChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (initialData?.id) {
                // Update existing subcategory
                await catalogApi.updateSubcategory(formData.categoryId, initialData.id, formData);
                alert('Subcategory updated successfully!');
            } else {
                // Create new subcategory
                await catalogApi.createSubcategory(formData.categoryId, formData);
                alert('Subcategory created successfully!');
            }
            onSuccess();
            onClose();
        } catch (error) {
            console.error('Failed to save subcategory', error);
            alert('Failed to save subcategory');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <form onSubmit={handleSubmit}>
                <DialogTitle>
                    {initialData ? 'Edit Subcategory' : 'Add Subcategory'}
                </DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={2.5}>
                        {formFields.map((field) => (
                            <Grid item {...field.grid} key={field.name}>
                                <ReusableInput
                                    label={field.label}
                                    name={field.name}
                                    type={field.type}
                                    value={formData[field.name]}
                                    onChange={(value) => handleChange(field.name, value)}
                                    options={field.options}
                                    required={field.required}
                                    disabled={loading}
                                    inputProps={field.inputProps}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose} disabled={loading}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="contained" disabled={loading}>
                        {loading ? 'Saving...' : 'Save'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}

SubcategoryForm.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSuccess: PropTypes.func.isRequired,
    initialData: PropTypes.object,
    categories: PropTypes.array.isRequired
};
