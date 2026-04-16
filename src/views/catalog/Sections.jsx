import { useEffect, useState } from 'react';

// material-ui
import { Box, Button, Chip, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import SectionForm from './SectionForm';
import catalogApi from 'api/catalog';

export default function Sections() {
    const [isLoading, setLoading] = useState(true);
    const [rows, setRows] = useState([]);
    const [openForm, setOpenForm] = useState(false);
    const [selectedSection, setSelectedSection] = useState(null);

    const fetchSections = async () => {
        setLoading(true);
        try {
            const response = await catalogApi.getAllSections();
            setRows(response.data || []);
        } catch (error) {
            console.error('Failed to fetch sections', error);
            setRows([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSections();
    }, []);

    const handleAdd = () => {
        setSelectedSection(null);
        setOpenForm(true);
    };

    const handleEdit = (row) => {
        setSelectedSection(row);
        setOpenForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this section?')) {
            try {
                await catalogApi.deleteSection(id);
                fetchSections();
                alert('Section deleted successfully!');
            } catch (error) {
                console.error('Failed to delete section', error);
                alert('Failed to delete section');
            }
        }
    };

    const columns = [
        {
            field: 'name',
            headerName: 'Name',
            flex: 1,
            minWidth: 180
        },
        {
            field: 'isActive',
            headerName: 'Status',
            flex: 0.6,
            minWidth: 140,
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
            field: 'actions',
            headerName: 'Actions',
            flex: 0.6,
            minWidth: 120,
            sortable: false,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton size="small" title="Edit" onClick={() => handleEdit(params.row)}>
                        <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" title="Delete" onClick={() => handleDelete(params.row.id)}>
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                </Box>
            )
        }
    ];

    return (
        <MainCard title="Sections">
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    sx={{ background: '#cec9d8', color: '#073C54' }}
                >
                    Add Section
                </Button>
            </Box>
            <TableComponent
                filteredRows={rows}
                columns={columns}
                tableType="simple"
                isLoading={isLoading}
            />
            <SectionForm
                open={openForm}
                onClose={() => setOpenForm(false)}
                onSuccess={fetchSections}
                initialData={selectedSection}
            />
        </MainCard>
    );
}
