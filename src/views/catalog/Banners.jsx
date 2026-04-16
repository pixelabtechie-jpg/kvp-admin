import { useEffect, useState } from 'react';

// material-ui
import { Box, Button, IconButton, Chip, Grid, Card, CardMedia, CardContent, Typography, CardActions } from '@mui/material';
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
                alert("Banner deleted successfully!");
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
            <Grid container spacing={3}>
                {rows.map((banner) => (
                    <Grid
                        item
                        key={banner.id}
                        xs={12}
                        sm={6}
                        md={4}
                        lg={3}
                        sx={{ display: "flex" }}
                    >
                        <Card
                            sx={{
                                width: "100%",
                                display: "flex",
                                flexDirection: "column",
                                borderRadius: 4,
                                overflow: "hidden",
                                transition: "all 0.3s ease",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                                "&:hover": {
                                    transform: "translateY(-6px)",
                                    boxShadow: "0 12px 28px rgba(0,0,0,0.12)"
                                }
                            }}
                        >
                            {/* Image */}
                            <Box sx={{ position: "relative" }}>
                                <CardMedia
                                    component="img"
                                    image={
                                        banner.imageUrls?.length > 0
                                            ? banner.imageUrls[0]
                                            : ""
                                    }
                                    alt={banner.title}
                                    sx={{
                                        height: 200,
                                        width: '100%',
                                        objectFit: "contain"
                                    }}
                                />

                                {/* Status Chip on Image */}
                                <Chip
                                    label={banner.isActive ? "Active" : "Inactive"}
                                    size="small"
                                    color={banner.isActive ? "success" : "default"}
                                    sx={{
                                        position: "absolute",
                                        top: 12,
                                        right: 12,
                                        backdropFilter: "blur(6px)"
                                    }}
                                />
                            </Box>

                            {/* Content */}
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 600,
                                        mb: 1,
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "normal"
                                    }}
                                >
                                    {banner.title}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden"
                                    }}
                                >
                                    {banner.description}
                                </Typography>
                            </CardContent>

                            {/* Actions */}
                            <CardActions
                                sx={{
                                    px: 2,
                                    pb: 2,
                                    justifyContent: "space-between"
                                }}
                            >
                                <Button
                                    size="small"
                                    startIcon={<EditIcon />}
                                    onClick={() => handleEdit(banner)}
                                >
                                    Edit
                                </Button>

                                <Button
                                    size="small"
                                    color="error"
                                    startIcon={<DeleteIcon />}
                                    onClick={() => handleDelete(banner.id)}
                                >
                                    Delete
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
            <BannerForm
                open={openForm}
                onClose={() => setOpenForm(false)}
                onSuccess={fetchBanners}
                initialData={selectedBanner}
            />
        </MainCard>
    );
}
