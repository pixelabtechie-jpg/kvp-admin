import React, { useEffect, useMemo, useState } from 'react';
import {
    Box,
    Button,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    FormControl,
    Grid,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    Slide,
    Typography
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ReusableInput from '../../ui-component/ReusableInput';
import catalogApi from '../../api/catalog';

const Transition = React.forwardRef((props, ref) => (
    <Slide direction="up" ref={ref} {...props} />
));

export default function HomePageSectionForm({
    open,
    onClose,
    onSuccess,
    initialData,
    sections = []
}) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        sectionId: '',
        productIds: [],
        displayOrder: 0,
        isActive: true
    });
    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [products, setProducts] = useState([]);
    const [productLabelMap, setProductLabelMap] = useState({});
    const [selectedCategoryId, setSelectedCategoryId] = useState('');
    const [selectedSubcategoryId, setSelectedSubcategoryId] = useState('');
    const [selectedBrandId, setSelectedBrandId] = useState('');
    const [selectedProductId, setSelectedProductId] = useState('');

    const productOptions = useMemo(() => products.map((product) => ({
        value: product.id,
        label: product.productTitle || product.name || product.id
    })), [products]);

    const fetchCategories = async () => {
        try {
            const response = await catalogApi.getAllCategories();
            setCategories(response.data || []);
        } catch (error) {
            console.error('Failed to fetch categories', error);
            setCategories([]);
        }
    };

    const fetchBrands = async () => {
        try {
            const response = await catalogApi.getAllBrands();
            setBrands(response.data || []);
        } catch (error) {
            console.error('Failed to fetch brands', error);
            setBrands([]);
        }
    };

    const fetchSubcategories = async (categoryId) => {
        if (!categoryId) {
            setSubcategories([]);
            return;
        }
        try {
            const response = await catalogApi.getAllSubcategories(categoryId);
            setSubcategories(response.data || []);
        } catch (error) {
            console.error('Failed to fetch subcategories', error);
            setSubcategories([]);
        }
    };

    const fetchProducts = async (categoryId = '', subCategoryId = '', brandId = '') => {
        try {
            const response = await catalogApi.getAllProducts(categoryId, subCategoryId, brandId);
            const productsData = Array.isArray(response) ? response : (response.data || []);
            setProducts(productsData);
            setProductLabelMap((prev) => {
                const next = { ...prev };
                productsData.forEach((product) => {
                    const label = product.productTitle || product.name || product.id;
                    if (product.id && label) {
                        next[product.id] = label;
                    }
                });
                return next;
            });
        } catch (error) {
            console.error('Failed to fetch products', error);
            setProducts([]);
        }
    };

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title || '',
                description: initialData.description || '',
                sectionId: initialData.section?.id || initialData.sectionId || '',
                productIds: Array.isArray(initialData.productIds)
                    ? initialData.productIds
                    : (Array.isArray(initialData.productId) ? initialData.productId : []),
                displayOrder: Number(initialData.displayOrder ?? 0),
                isActive: Boolean(initialData.isActive)
            });
        } else {
            setFormData({
                title: '',
                description: '',
                sectionId: '',
                productIds: [],
                displayOrder: 0,
                isActive: true
            });
        }
    }, [initialData, open]);

    useEffect(() => {
        if (!open) return;
        fetchCategories();
        fetchBrands();
        fetchProducts();
    }, [open]);

    useEffect(() => {
        if (selectedCategoryId) {
            fetchSubcategories(selectedCategoryId);
        } else {
            setSubcategories([]);
            setSelectedSubcategoryId('');
        }
    }, [selectedCategoryId]);

    useEffect(() => {
        if (!open) return;
        fetchProducts(selectedCategoryId, selectedSubcategoryId, selectedBrandId);
    }, [open, selectedCategoryId, selectedSubcategoryId, selectedBrandId]);

    const handleChange = (name, value) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddProduct = () => {
        if (!selectedProductId) {
            alert('Please select a product');
            return;
        }
        if (formData.productIds.includes(selectedProductId)) {
            alert('Product already added');
            return;
        }
        setFormData((prev) => ({
            ...prev,
            productIds: [...prev.productIds, selectedProductId]
        }));
        const selectedLabel = productOptions.find((option) => option.value === selectedProductId)?.label;
        if (selectedLabel) {
            setProductLabelMap((prev) => ({
                ...prev,
                [selectedProductId]: selectedLabel
            }));
        }
        setSelectedProductId('');
    };

    const handleRemoveProduct = (productId) => {
        setFormData((prev) => ({
            ...prev,
            productIds: prev.productIds.filter((id) => id !== productId)
        }));
    };

    const getProductLabel = (productId) => {
        return productLabelMap[productId] || productId;
    };

    const buildPayload = () => {
        const selectedSection = sections.find((section) => section.id === formData.sectionId);
        return {
            title: formData.title,
            description: formData.description,
            productIds: formData.productIds,
            section: selectedSection
                ? {
                    id: selectedSection.id,
                    name: selectedSection.name,
                    isActive: selectedSection.isActive
                }
                : null,
            displayOrder: Number(formData.displayOrder) || 0,
            isActive: Boolean(formData.isActive)
        };
    };

    const handleSubmit = async () => {
        if (!formData.sectionId) {
            alert('Please select a section');
            return;
        }
        if (!formData.title) {
            alert('Please enter a title');
            return;
        }

        try {
            const payload = buildPayload();
            if (initialData?.id) {
                await catalogApi.updateHomePageSection(initialData.id, payload);
                alert('Home page section updated successfully!');
            } else {
                await catalogApi.createHomePageSection(payload);
                alert('Home page section created successfully!');
            }
            onSuccess();
            onClose();
        } catch (error) {
            console.error('Error saving home page section:', error);
            alert('Failed to save home page section.');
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
                <Typography variant="h4">
                    {initialData ? 'Edit Home Page Section' : 'Add Home Page Section'}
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
                        <FormControl fullWidth>
                            <InputLabel id="homepage-section-select-label">Section</InputLabel>
                            <Select
                                labelId="homepage-section-select-label"
                                label="Section"
                                value={formData.sectionId}
                                onChange={(e) => handleChange('sectionId', e.target.value)}
                            >
                                <MenuItem value="">
                                    <em>Select section</em>
                                </MenuItem>
                                {sections.map((section) => (
                                    <MenuItem key={section.id} value={section.id}>
                                        {section.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                            <Box sx={{ minWidth: 200, flex: 1 }}>
                                <ReusableInput
                                    label="Category"
                                    name="categoryId"
                                    type="select"
                                    value={selectedCategoryId}
                                    onChange={(value) => setSelectedCategoryId(value)}
                                    options={[
                                        { value: '', label: 'All Categories' },
                                        ...categories.map((category) => ({ value: category.id, label: category.name }))
                                    ]}
                                />
                            </Box>
                            <Box sx={{ minWidth: 200, flex: 1 }}>
                                <ReusableInput
                                    label="Subcategory"
                                    name="subCategoryId"
                                    type="select"
                                    value={selectedSubcategoryId}
                                    onChange={(value) => setSelectedSubcategoryId(value)}
                                    options={[
                                        { value: '', label: 'All Subcategories' },
                                        ...subcategories.map((subcategory) => ({ value: subcategory.id, label: subcategory.name }))
                                    ]}
                                    disabled={!selectedCategoryId}
                                />
                            </Box>
                            <Box sx={{ minWidth: 200, flex: 1 }}>
                                <ReusableInput
                                    label="Brand"
                                    name="brandId"
                                    type="select"
                                    value={selectedBrandId}
                                    onChange={(value) => setSelectedBrandId(value)}
                                    options={[
                                        { value: '', label: 'All Brands' },
                                        ...brands.map((brand) => ({ value: brand.id, label: brand.name }))
                                    ]}
                                />
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item xs={12}>
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                            <FormControl sx={{ minWidth: 260, flex: 1 }}>
                                <InputLabel id="homepage-products-select-label">Product</InputLabel>
                                <Select
                                    labelId="homepage-products-select-label"
                                    label="Product"
                                    value={selectedProductId}
                                    onChange={(e) => setSelectedProductId(e.target.value)}
                                >
                                    <MenuItem value="">
                                        <em>Select product</em>
                                    </MenuItem>
                                    {productOptions.map((option) => (
                                        <MenuItem key={option.value} value={option.value}>
                                            {option.label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                            <Button
                                variant="contained"
                                onClick={handleAddProduct}
                                sx={{ background: '#cec9d8', color: '#073C54', height: 40 }}
                            >
                                Add Product
                            </Button>
                        </Box>
                        {formData.productIds.length > 0 && (
                            <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                {formData.productIds.map((productId) => (
                                    <Chip
                                        key={productId}
                                        label={getProductLabel(productId)}
                                        onDelete={() => handleRemoveProduct(productId)}
                                        variant="outlined"
                                    />
                                ))}
                            </Box>
                        )}
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <ReusableInput
                            name="displayOrder"
                            label="Display Order"
                            type="number"
                            value={formData.displayOrder}
                            onChange={(value) => handleChange('displayOrder', value)}
                        />
                    </Grid>
                    <Grid item xs={12} md={6}>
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
                    disabled={!formData.title || !formData.sectionId}
                    background="#cec9d8"
                >
                    Submit
                </Button>
            </DialogActions>
        </Dialog>
    );
}
