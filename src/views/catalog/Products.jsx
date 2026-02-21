import { useEffect, useState } from 'react';

// material-ui
import { Box, Button, IconButton } from '@mui/material';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import catalogApi from 'api/catalog';

export default function Products() {
    const [isLoading, setLoading] = useState(true);
    const [rows, setRows] = useState([]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const data = await catalogApi.getAllProducts();
            setRows(data || []);
        } catch (error) {
            console.error("Failed to fetch products", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAdd = () => {
        alert("Add Product functionality pending");
    };

    const handleEdit = (row) => {
        alert("Edit Product functionality pending");
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await catalogApi.deleteProduct(id);
                fetchProducts();
            } catch (error) {
                console.error("Failed to delete product", error);
                alert("Failed to delete product");
            }
        }
    };

    const columns = [
        {
            field: "name",
            headerName: "Name",
            flex: 1,
            minWidth: 150,
        },
        {
            field: "description",
            headerName: "Description",
            flex: 2,
            minWidth: 200,
        },
        {
            field: "actions",
            headerName: "Actions",
            flex: 0.5,
            minWidth: 100,
            sortable: false,
            renderCell: (params) => (
                <Box sx={{ display: "flex", gap: 1 }}>
                    <IconButton size="small" title="Edit" onClick={() => handleEdit(params.row)}>
                        <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" title="Delete" onClick={() => handleDelete(params.row.id)}>
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                </Box>
            ),
        },
    ];

    return (
        <MainCard title="Products">
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    sx={{ background: "#cec9d8", color: "#073C54" }}
                >
                    Add Product
                </Button>
            </Box>
            <TableComponent
                filteredRows={rows}
                columns={columns}
                tableType="simple"
            />
        </MainCard>
    );
}
