import { useEffect, useMemo, useState } from 'react';

// material-ui
import {
    Box,
    Button,
    Chip,
    FormControl,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    TextField
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import catalogApi from 'api/catalog';

export default function SkuAttributes() {
    const [isLoading, setLoading] = useState(false);
    const [rows, setRows] = useState([]);
    const [products, setProducts] = useState([]);
    const [skus, setSkus] = useState([]);
    const [attributes, setAttributes] = useState([]);

    const [selectedProductId, setSelectedProductId] = useState('');
    const [selectedSkuId, setSelectedSkuId] = useState('');
    const [selectedAttributeId, setSelectedAttributeId] = useState('');
    const [valuesInput, setValuesInput] = useState('');

    const fetchProducts = async () => {
        try {
            const response = await catalogApi.getAllProducts();
            setProducts(response.data || response || []);
        } catch (error) {
            console.error('Failed to fetch products', error);
        }
    };

    const fetchAttributes = async () => {
        try {
            const response = await catalogApi.getAllAttributes();
            setAttributes(response.data || response || []);
        } catch (error) {
            console.error('Failed to fetch attributes', error);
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

    const fetchSkuAttributes = async (skuId) => {
        if (!skuId) {
            setRows([]);
            return;
        }
        setLoading(true);
        try {
            const response = await catalogApi.getSkuAttributes(skuId);
            setRows(response.data || response || []);
        } catch (error) {
            console.error('Failed to fetch SKU attributes', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchAttributes();
    }, []);

    useEffect(() => {
        setSelectedSkuId('');
        setRows([]);
        fetchSkus(selectedProductId || null);
    }, [selectedProductId]);

    useEffect(() => {
        fetchSkuAttributes(selectedSkuId);
    }, [selectedProductId, selectedSkuId]);

    const normalizeValues = (values) => {
        return String(values || '')
            .split(',')
            .map((value) => value.trim())
            .filter(Boolean);
    };

    const handleAttach = async () => {
        if (!selectedProductId) {
            alert('Please select a product');
            return;
        }
        if (!selectedSkuId) {
            alert('Please select a SKU');
            return;
        }
        if (!selectedAttributeId) {
            alert('Please select an attribute');
            return;
        }

        const normalizedValues = normalizeValues(valuesInput);
        if (normalizedValues.length === 0) {
            alert('Please enter attribute values');
            return;
        }

        setLoading(true);
        try {
            await catalogApi.attachSkuAttribute(selectedSkuId, {
                attributeId: selectedAttributeId,
                values: normalizedValues
            });
            setValuesInput('');
            setSelectedAttributeId('');
            fetchSkuAttributes(selectedSkuId);
        } catch (error) {
            console.error('Failed to attach SKU attribute', error);
            alert('Failed to attach SKU attribute');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (row) => {
        if (!selectedSkuId) return;
        const attributeId = row.attributeId || row.id;
        if (!attributeId) return;

        if (window.confirm('Are you sure you want to delete this SKU attribute?')) {
            try {
                await catalogApi.detachSkuAttribute(selectedSkuId, attributeId);
                fetchSkuAttributes(selectedSkuId);
            } catch (error) {
                console.error('Failed to delete SKU attribute', error);
                alert('Failed to delete SKU attribute');
            }
        }
    };

    const getAttributeName = (attributeId) => {
        const attr = attributes.find((a) => a.id === attributeId);
        return attr?.name || attributeId || 'N/A';
    };

    const renderValues = (values) => {
        const list = Array.isArray(values) ? values : normalizeValues(values);
        if (list.length === 0) return 'N/A';
        return (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {list.map((value, index) => (
                    <Chip key={`${value}-${index}`} label={value} size="small" variant="outlined" />
                ))}
            </Box>
        );
    };

    const columns = useMemo(() => [
        {
            field: 'attributeName',
            headerName: 'Attribute',
            flex: 1,
            minWidth: 180,
            valueGetter: (params) => params?.row?.attributeName || getAttributeName(params?.row?.attributeId)
        },
        {
            field: 'values',
            headerName: 'Values',
            flex: 1.5,
            minWidth: 220,
            renderCell: (params) => renderValues(params.value)
        },
        {
            field: 'actions',
            headerName: 'Actions',
            flex: 0.5,
            minWidth: 120,
            sortable: false,
            renderCell: (params) => (
                <IconButton size="small" color="error" onClick={() => handleDelete(params.row)}>
                    <DeleteIcon fontSize="small" />
                </IconButton>
            )
        }
    ], [attributes]);

    return (
        <MainCard title="SKU Attributes">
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

                <FormControl sx={{ minWidth: 200 }} size="small" disabled={!selectedSkuId}>
                    <InputLabel>Attribute</InputLabel>
                    <Select
                        value={selectedAttributeId}
                        label="Attribute"
                        onChange={(e) => setSelectedAttributeId(e.target.value)}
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

                <TextField
                    size="small"
                    label="Values"
                    placeholder="e.g., Red, Large"
                    value={valuesInput}
                    onChange={(e) => setValuesInput(e.target.value)}
                    sx={{ minWidth: 240 }}
                    disabled={!selectedSkuId}
                />

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAttach}
                    disabled={isLoading || !selectedSkuId}
                    sx={{ background: '#cec9d8', color: '#073C54' }}
                >
                    Attach
                </Button>
            </Box>

            <TableComponent
                filteredRows={rows}
                columns={columns}
                isLoading={isLoading}
            />
        </MainCard>
    );
}
