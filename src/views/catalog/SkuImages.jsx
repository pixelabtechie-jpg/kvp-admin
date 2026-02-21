import { useEffect, useState } from 'react';

// material-ui
import {
    Box,
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import SkuImageUpload from './SkuImageUpload';
import catalogApi from 'api/catalog';

export default function SkuImages() {
    const [products, setProducts] = useState([]);
    const [skus, setSkus] = useState([]);
    const [selectedProductId, setSelectedProductId] = useState('');
    const [selectedSkuId, setSelectedSkuId] = useState('');
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchProducts = async () => {
        try {
            const response = await catalogApi.getAllProducts();
            setProducts(response.data || response || []);
        } catch (error) {
            console.error('Failed to fetch products', error);
        }
    };

    const fetchSkus = async (productId) => {
        if (!productId) {
            setSkus([]);
            return;
        }
        try {
            const response = await catalogApi.getSkusByProductId(productId);
            setSkus(response.data || response || []);
        } catch (error) {
            console.error('Failed to fetch SKUs', error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        setSelectedSkuId('');
        setImages([]);
        fetchSkus(selectedProductId || null);
    }, [selectedProductId]);

    const handleUpload = async () => {
        if (!selectedProductId) {
            alert('Please select a product');
            return;
        }
        if (!selectedSkuId) {
            alert('Please select a SKU');
            return;
        }
        if (!images.length) {
            alert('Please select images');
            return;
        }

        setLoading(true);
        try {
            const formData = new FormData();
            images.forEach((file) => formData.append('images', file));

            await catalogApi.uploadImageForSku(selectedSkuId, formData);
            setImages([]);
            alert('Images uploaded successfully');
        } catch (error) {
            console.error('Failed to upload images', error);
            alert('Failed to upload images');
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainCard title="SKU Images">
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
                <FormControl sx={{ minWidth: 240 }} size="small">
                    <InputLabel>Product</InputLabel>
                    <Select
                        value={selectedProductId}
                        label="Product"
                        onChange={(e) => setSelectedProductId(e.target.value)}
                    >
                        <MenuItem value="">
                            <em>Select product</em>
                        </MenuItem>
                        {products.map((product) => (
                            <MenuItem key={product.id} value={product.id}>
                                {product.productTitle}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 200 }} size="small" disabled={!selectedProductId}>
                    <InputLabel>SKU</InputLabel>
                    <Select
                        value={selectedSkuId}
                        label="SKU"
                        onChange={(e) => setSelectedSkuId(e.target.value)}
                    >
                        <MenuItem value="">
                            <em>Select SKU</em>
                        </MenuItem>
                        {skus.map((sku) => (
                            <MenuItem key={sku.id} value={sku.id}>
                                {sku.skuCode}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>

            <SkuImageUpload images={images} onChange={setImages} disabled={!selectedSkuId || loading} />

            <Box sx={{ mt: 2 }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleUpload}
                    disabled={loading || !selectedSkuId}
                    sx={{ background: '#cec9d8', color: '#073C54' }}
                >
                    {loading ? 'Uploading...' : 'Upload Images'}
                </Button>
            </Box>
        </MainCard>
    );
}
