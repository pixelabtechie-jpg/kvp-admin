import { useEffect, useState } from 'react';

// material-ui
import { Box, Button, IconButton, Chip } from '@mui/material';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import BannerForm from './BannerForm';
import catalogApi from 'api/catalog';

export default function Banners() {
    const [isLoading, setLoading] = useState(true);
    const [rows, setRows] = useState([]);
    const [openForm, setOpenForm] = useState(false);
    const [selectedBanner, setSelectedBanner] = useState(null);

    const fetchBanners = async () => {
        setLoading(true);
        try {
            const response = await catalogApi.getAllBanners();
            setRows(response.data || []);
        } catch (error) {
            console.error("Failed to fetch banners", error);
            setRows([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBanners();
    }, []);

    const handleAdd = () => {
        setSelectedBanner(null);
        setOpenForm(true);
    };

    const handleEdit = (row) => {
        setSelectedBanner(row);
        setOpenForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this banner?")) {
            try {
                await catalogApi.deleteBanner(id);
                fetchBanners();
            } catch (error) {
                console.error("Failed to delete banner", error);
                alert("Failed to delete banner");
            }
        }
    };

    const columns = [
        {
            field: "title",
            headerName: "Title",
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
            field: "imageUrls",
            headerName: "Images",
            flex: 1,
            minWidth: 100,
            renderCell: (params) => {
                const imageCount = Array.isArray(params.value) ? params.value.length : 0;
                return <Chip label={`${imageCount} image(s)`} size="small" />;
            }
        },
        {
            field: "isActive",
            headerName: "Status",
            flex: 0.6,
            minWidth: 100,
            renderCell: (params) => (
                <Chip
                    size="small"
                    label={params.value ? 'Active' : 'Inactive'}
                    color={params.value ? 'success' : 'default'}
                    variant={params.value ? 'filled' : 'outlined'}
                />
            )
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
        <MainCard title="Banners">
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    sx={{ background: "#cec9d8", color: "#073C54" }}
                >
                    Add Banner
                </Button>
            </Box>
            <TableComponent
                filteredRows={rows}
                columns={columns}
                tableType="simple"
                isLoading={isLoading}
            />
            <BannerForm
                open={openForm}
                onClose={() => setOpenForm(false)}
                onSuccess={fetchBanners}
                initialData={selectedBanner}
            />
        </MainCard>
    );
}
