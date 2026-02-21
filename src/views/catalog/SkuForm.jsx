import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

// material-ui
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
    Typography,
    IconButton,
    Divider
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

// project imports
import catalogApi from 'api/catalog';

export default function SkuForm({ open, onClose, sku, products }) {
    const [formData, setFormData] = useState({
        productId: '',
        skuCode: '',
        price: '',
        stockQuantity: ''
    });

    const [attributes, setAttributes] = useState([]);
    const [selectedAttributes, setSelectedAttributes] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchAttributes();
        if (sku) {
            setFormData({
                productId: sku.productId || '',
                skuCode: sku.skuCode || '',
                price: sku.price || '',
                stockQuantity: sku.stockQuantity || ''
            });
            if (sku.attributes && sku.attributes.length > 0) {
                const attrs = sku.attributes.map(attr => ({
                    attributeId: attr.attributeId,
                    attributeName: attr.attributeName,
                    values: Array.isArray(attr.values) ? attr.values.join(', ') : attr.values || ''
                }));
                setSelectedAttributes(attrs);
            }
        }
    }, [sku]);

    const fetchAttributes = async () => {
        try {
            const response = await catalogApi.getAllAttributes();
            setAttributes(response.data || []);
        } catch (error) {
            console.error('Failed to fetch attributes', error);
        }
    };



    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddAttribute = () => {
        setSelectedAttributes(prev => [...prev, {
            attributeId: '',
            attributeName: '',
            values: ''
        }]);
    };

    const handleRemoveAttribute = (index) => {
        setSelectedAttributes(prev => prev.filter((_, i) => i !== index));
    };

    const handleAttributeChange = (index, field, value) => {
        setSelectedAttributes(prev => {
            const updated = [...prev];
            if (field === 'attributeId') {
                const selectedAttr = attributes.find(a => a.id === value);
                updated[index] = {
                    ...updated[index],
                    attributeId: value,
                    attributeName: selectedAttr?.name || ''
                };
            } else {
                updated[index][field] = value;
            }
            return updated;
        });
    };


    const handleSubmit = async () => {
        // Validation
        if (!formData.productId) {
            alert('Please select a product');
            return;
        }
        if (!formData.skuCode) {
            alert('Please enter SKU code');
            return;
        }
        if (!formData.price || formData.price <= 0) {
            alert('Please enter a valid price');
            return;
        }
        if (formData.stockQuantity < 0) {
            alert('Stock quantity cannot be negative');
            return;
        }

        setLoading(true);
        try {
            const skuAttributes = selectedAttributes
                .map(attr => {
                    const values = String(attr.values || '')
                        .split(',')
                        .map((value) => value.trim())
                        .filter(Boolean);

                    return {
                        attributeId: attr.attributeId,
                        values
                    };
                })
                .filter(attr => attr.attributeId && attr.values.length > 0);

            const skuData = {
                skuCode: formData.skuCode,
                price: parseFloat(formData.price),
                stockQuantity: parseInt(formData.stockQuantity) || 0,
                attributes: skuAttributes
            };

            let skuId;
            if (sku?.id) {
                // Update existing SKU
                await catalogApi.updateSku(sku.id, skuData);
                skuId = sku.id;
                alert('SKU updated successfully');
            } else {
                // Create new SKU
                const response = await catalogApi.createSku(formData.productId, skuData);
                skuId = response.id || response.data?.id;
                alert('SKU created successfully');
            }

            onClose();
        } catch (error) {
            console.error('Failed to save SKU:', error);
            alert('Failed to save SKU: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog 
            open={open} 
            onClose={onClose} 
            maxWidth="md" 
            fullWidth
        >
            <DialogTitle>
                {sku ? 'Edit SKU' : 'Add New SKU'}
            </DialogTitle>
            <DialogContent dividers>
                <Grid container spacing={3}>
                    {/* Product Selection */}
                    <Grid item xs={12}>
                        <FormControl fullWidth required>
                            <InputLabel>Product</InputLabel>
                            <Select
                                name="productId"
                                value={formData.productId}
                                onChange={handleInputChange}
                                label="Product"
                                disabled={!!sku}
                            >
                                <MenuItem value="">
                                    <em>Select a product</em>
                                </MenuItem>
                                {products.map((product) => (
                                    <MenuItem key={product.id} value={product.id}>
                                        {product.productTitle}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* SKU Code */}
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            required
                            label="SKU Code"
                            name="skuCode"
                            value={formData.skuCode}
                            onChange={handleInputChange}
                            placeholder="e.g., COTTON-SAR-SIL"
                        />
                    </Grid>

                    {/* Price */}
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            required
                            label="Price"
                            name="price"
                            type="number"
                            value={formData.price}
                            onChange={handleInputChange}
                            inputProps={{ min: 0, step: 0.01 }}
                            placeholder="0.00"
                        />
                    </Grid>

                    {/* Stock Quantity */}
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            required
                            label="Stock Quantity"
                            name="stockQuantity"
                            type="number"
                            value={formData.stockQuantity}
                            onChange={handleInputChange}
                            inputProps={{ min: 0, step: 1 }}
                            placeholder="0"
                        />
                    </Grid>

                    {/* Attributes Section */}
                    <Grid item xs={12}>
                        <Divider sx={{ my: 2 }} />
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <Typography variant="h6" component="div">
                                SKU Attributes (Color, Size, etc.)
                            </Typography>
                            <Button
                                variant="outlined"
                                size="small"
                                startIcon={<AddIcon />}
                                onClick={handleAddAttribute}
                            >
                                Add Attribute
                            </Button>
                        </Box>

                        {selectedAttributes.length === 0 && (
                            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                                No attributes added. Click "Add Attribute" to specify product variations.
                            </Typography>
                        )}

                        {selectedAttributes.map((attr, index) => (
                            <Box 
                                key={index} 
                                sx={{ 
                                    mb: 2, 
                                    p: 2, 
                                    border: '1px solid #e0e0e0', 
                                    borderRadius: 1,
                                    backgroundColor: '#fafafa'
                                }}
                            >
                                <Grid container spacing={2} alignItems="center">
                                    <Grid item xs={12} md={5}>
                                        <FormControl fullWidth size="small">
                                            <InputLabel>Attribute</InputLabel>
                                            <Select
                                                value={attr.attributeId}
                                                onChange={(e) => handleAttributeChange(index, 'attributeId', e.target.value)}
                                                label="Attribute"
                                            >
                                                <MenuItem value="">
                                                    <em>Select attribute</em>
                                                </MenuItem>
                                                {attributes.map((attribute) => (
                                                    <MenuItem key={attribute.id} value={attribute.id}>
                                                        {attribute.name}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            size="small"
                                            label="Values"
                                            value={attr.values}
                                            onChange={(e) => handleAttributeChange(index, 'values', e.target.value)}
                                            placeholder="e.g., Red, Blue, Green"
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={1}>
                                        <IconButton
                                            color="error"
                                            onClick={() => handleRemoveAttribute(index)}
                                            size="small"
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </Grid>
                                </Grid>
                            </Box>
                        ))}
                    </Grid>

                </Grid>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={loading}>
                    Cancel
                </Button>
                <Button 
                    onClick={handleSubmit} 
                    variant="contained" 
                    disabled={loading}
                >
                    {loading ? 'Saving...' : (sku ? 'Update' : 'Create')}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

SkuForm.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    sku: PropTypes.object,
    products: PropTypes.array.isRequired
};
