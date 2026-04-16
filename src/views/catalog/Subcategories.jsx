import { useEffect, useState } from 'react';

// material-ui
import Grid from '@mui/material/Grid';
import { Box, Button, IconButton, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import SubcategoryForm from './SubcategoryForm';
import catalogApi from 'api/catalog';
import { gridSpacing } from 'store/constant';

export default function Subcategories() {
    const [isLoading, setLoading] = useState(true);
    const [rows, setRows] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategoryId, setSelectedCategoryId] = useState('');
    const [openForm, setOpenForm] = useState(false);
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);

    const fetchCategories = async () => {
        try {
            const response = await catalogApi.getAllCategories();
            setCategories(response.data || []);
            // Don't auto-select first category, leave it empty
        } catch (error) {
            console.error("Failed to fetch categories", error);
        }
    };

    const fetchSubcategories = async (categoryId = '') => {
        setLoading(true);
        try {
            const response = await catalogApi.getAllSubcategories(categoryId);
            setRows(response.data || []);
        } catch (error) {
            console.error("Failed to fetch subcategories", error);
            setRows([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
        fetchSubcategories(); // Fetch all subcategories on initial load
    }, []);

    useEffect(() => {
        fetchSubcategories(selectedCategoryId);
    }, [selectedCategoryId]);

    const handleAdd = () => {
        setSelectedSubcategory(null);
        setOpenForm(true);
    };

    const handleEdit = (row) => {
        setSelectedSubcategory(row);
        setOpenForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this subcategory?")) {
            try {
                await catalogApi.deleteSubcategory(selectedCategoryId, id);
                alert('Subcategory deleted successfully!');
                fetchSubcategories(selectedCategoryId);
            } catch (error) {
                console.error("Failed to delete subcategory", error);
                alert("Failed to delete subcategory");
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
        <MainCard title="Subcategories">
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <FormControl sx={{ minWidth: 200 }}>
                    <InputLabel id="category-select-label">Category</InputLabel>
                    <Select
                        labelId="category-select-label"
                        id="category-select"
                        value={selectedCategoryId}
                        label="Category"
                        onChange={(e) => setSelectedCategoryId(e.target.value)}
                    >
                        <MenuItem value="">All Categories</MenuItem>
                        {categories.map((category) => (
                            <MenuItem key={category.id} value={category.id}>
                                {category.name}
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
                    Add Subcategory
                </Button>
            </Box>
            <TableComponent
                filteredRows={rows}
                columns={columns}
                tableType="simple"
                isLoading={isLoading}
            />
            <SubcategoryForm
                open={openForm}
                onClose={() => setOpenForm(false)}
                onSuccess={() => fetchSubcategories(selectedCategoryId)}
                initialData={selectedSubcategory}
                categories={categories}
            />
        </MainCard>
    );
}
