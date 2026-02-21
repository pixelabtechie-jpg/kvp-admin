import { useEffect, useState } from 'react';

// material-ui
import { 
    Box, 
    Button, 
    IconButton, 
    FormControl, 
    InputLabel, 
    Select, 
    MenuItem,
    Chip 
} from '@mui/material';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import SkuForm from './SkuForm';
import catalogApi from 'api/catalog';

export default function Skus() {
    const [isLoading, setLoading] = useState(true);
    const [rows, setRows] = useState([]);
    const [products, setProducts] = useState([]);
    const [selectedProductId, setSelectedProductId] = useState('');
    const [openForm, setOpenForm] = useState(false);
    const [selectedSku, setSelectedSku] = useState(null);

    const fetchProducts = async () => {
        try {
            const response = await catalogApi.getAllProducts();
            // Handle API response structure {statusCode, status, message, data}
            setProducts(response.data || response || []);
        } catch (error) {
            console.error("Failed to fetch products", error);
        }
    };

    const fetchSkus = async (productId = null) => {
        setLoading(true);
        try {
            const response = await catalogApi.getAllSkus(productId);
            // Handle API response structure {statusCode, status, message, data}
            setRows(response.data || response || []);
        } catch (error) {
            console.error("Failed to fetch SKUs", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchSkus();
    }, []);

    const handleProductChange = (event) => {
        const productId = event.target.value;
        setSelectedProductId(productId);
        fetchSkus(productId || null);
    };

    const handleAdd = () => {
        setSelectedSku(null);
        setOpenForm(true);
    };

    const handleEdit = (row) => {
        setSelectedSku(row);
        setOpenForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this SKU?")) {
            try {
                await catalogApi.deleteSku(id);
                fetchSkus(selectedProductId || null);
            } catch (error) {
                console.error("Failed to delete SKU", error);
                alert("Failed to delete SKU");
            }
        }
    };

    const handleFormClose = () => {
        setOpenForm(false);
        setSelectedSku(null);
        fetchSkus(selectedProductId || null);
    };

    const formatPrice = (price) => {
        return price ? `₹${parseFloat(price).toFixed(2)}` : 'N/A';
    };

    const getProductName = (productId) => {
        const product = products.find(p => p.id === productId);
        return product?.productTitle || 'N/A';
    };

    const columns = [
        {
            field: "skuCode",
            headerName: "SKU Code",
            flex: 1,
            minWidth: 150,
        },
        {
            field: "productId",
            headerName: "Product",
            flex: 1.5,
            minWidth: 200,
            valueGetter: (params) => {
                const productId = params?.row?.productId || params;
                return getProductName(productId);
            },
        },
        {
            field: "price",
            headerName: "Price",
            flex: 0.8,
            minWidth: 100,
            renderCell: (params) => formatPrice(params.value),
        },
        {
            field: "stockQuantity",
            headerName: "Stock",
            flex: 0.8,
            minWidth: 100,
            renderCell: (params) => {
                const stock = params.value || 0;
                const color = stock > 10 ? 'success' : stock > 0 ? 'warning' : 'error';
                return (
                    <Chip 
                        label={stock} 
                        color={color} 
                        size="small" 
                    />
                );
            },
        },
        {
            field: "actions",
            headerName: "Actions",
            flex: 0.5,
            minWidth: 120,
            sortable: false,
            renderCell: (params) => (
                <Box sx={{ display: "flex", gap: 1 }}>
                    <IconButton 
                        size="small" 
                        title="Edit" 
                        onClick={() => handleEdit(params.row)}
                        color="primary"
                    >
                        <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton 
                        size="small" 
                        title="Delete" 
                        onClick={() => handleDelete(params.row.id)}
                        color="error"
                    >
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                </Box>
            ),
        },
    ];

    return (
        <MainCard title="SKU Management">
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
                <FormControl sx={{ minWidth: 300 }}>
                    <InputLabel>Filter by Product</InputLabel>
                    <Select
                        value={selectedProductId}
                        label="Filter by Product"
                        onChange={handleProductChange}
                        size="small"
                    >
                        <MenuItem value="">
                            <em>All Products</em>
                        </MenuItem>
                        {products.map((product) => (
                            <MenuItem key={product.id} value={product.id}>
                                {product.productTitle}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    sx={{ background: "#cec9d8", color: "#073C54" }}
                >
                    Add SKU
                </Button>
            </Box>

            <TableComponent
                filteredRows={rows}
                columns={columns}
                isLoading={isLoading}
            />

            {openForm && (
                <SkuForm
                    open={openForm}
                    onClose={handleFormClose}
                    sku={selectedSku}
                    products={products}
                />
            )}
        </MainCard>
    );
}
