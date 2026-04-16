import { useEffect, useState } from 'react';

// material-ui
import Grid from '@mui/material/Grid';
import { Box, Button, IconButton, Chip } from '@mui/material';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import CategoryForm from './CategoryForm';
import catalogApi from 'api/catalog';
import { gridSpacing } from 'store/constant';

export default function Categories() {
    const [isLoading, setLoading] = useState(true);
    const [rows, setRows] = useState([]);
    const [openForm, setOpenForm] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const response = await catalogApi.getAllCategories();
            // API returns {statusCode, status, message, data}
            // Extract the data array from the response
            setRows(response.data || []);
        } catch (error) {
            console.error("Failed to fetch categories", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleAdd = () => {
        setSelectedCategory(null);
        setOpenForm(true);
    };

    const handleEdit = (row) => {
        setSelectedCategory(row);
        setOpenForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this category?")) {
            try {
                await catalogApi.deleteCategory(id);
                fetchCategories();
                alert("Category deleted successfully!");
            } catch (error) {
                console.error("Failed to delete category", error);
                alert("Failed to delete category");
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
        <MainCard title="Categories">
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    sx={{ background: "#cec9d8", color: "#073C54" }}
                >
                    Add Category
                </Button>
            </Box>
            <TableComponent
                filteredRows={rows}
                columns={columns}
                tableType="simple"
                isLoading={isLoading}
            />
            <CategoryForm
                open={openForm}
                onClose={() => setOpenForm(false)}
                onSuccess={fetchCategories}
                initialData={selectedCategory}
            />
        </MainCard>
    );
}
