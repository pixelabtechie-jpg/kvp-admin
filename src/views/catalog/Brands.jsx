import { useEffect, useState } from 'react';

// material-ui
import { Box, Button, IconButton } from '@mui/material';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import BrandForm from './BrandForm';
import catalogApi from 'api/catalog';

export default function Brands() {
    const [isLoading, setLoading] = useState(true);
    const [rows, setRows] = useState([]);
    const [openForm, setOpenForm] = useState(false);
    const [selectedBrand, setSelectedBrand] = useState(null);

    const fetchBrands = async () => {
        setLoading(true);
        try {
            const response = await catalogApi.getAllBrands();
            // API returns {statusCode, status, message, data}
            // Extract the data array from the response
            setRows(response.data || []);
        } catch (error) {
            console.error("Failed to fetch brands", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBrands();
    }, []);

    const handleAdd = () => {
        setSelectedBrand(null);
        setOpenForm(true);
    };

    const handleEdit = (row) => {
        setSelectedBrand(row);
        setOpenForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this brand?")) {
            try {
                await catalogApi.deleteBrand(id);
                fetchBrands();
                alert("Brand deleted successfully!");
            } catch (error) {
                console.error("Failed to delete brand", error);
                alert("Failed to delete brand");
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
        <MainCard title="Brands">
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    sx={{ background: "#cec9d8", color: "#073C54" }}
                >
                    Add Brand
                </Button>
            </Box>
            <TableComponent
                filteredRows={rows}
                columns={columns}
                tableType="simple"
                isLoading={isLoading}
            />
            <BrandForm
                open={openForm}
                onClose={() => setOpenForm(false)}
                onSuccess={fetchBrands}
                initialData={selectedBrand}
            />
        </MainCard>
    );
}
