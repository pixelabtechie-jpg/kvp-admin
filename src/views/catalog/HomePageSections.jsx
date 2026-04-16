import { useEffect, useMemo, useState } from 'react';

// material-ui
import { Box, Button, Chip, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import HomePageSectionForm from './HomePageSectionForm';
import catalogApi from 'api/catalog';

export default function HomePageSections() {
    const [isLoading, setLoading] = useState(true);
    const [rows, setRows] = useState([]);
    const [sections, setSections] = useState([]);
    const [openForm, setOpenForm] = useState(false);
    const [selectedRow, setSelectedRow] = useState(null);

    const fetchSections = async () => {
        try {
            const response = await catalogApi.getAllSections();
            setSections(response.data || []);
        } catch (error) {
            console.error('Failed to fetch sections', error);
            setSections([]);
        }
    };

    const fetchHomePageSections = async () => {
        setLoading(true);
        try {
            const response = await catalogApi.getAllHomePageSections();
            setRows(response.data || []);
        } catch (error) {
            console.error('Failed to fetch homepage sections', error);
            setRows([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSections();
        fetchHomePageSections();
    }, []);

    const handleAdd = () => {
        setSelectedRow(null);
        setOpenForm(true);
    };

    const handleEdit = (row) => {
        setSelectedRow(row);
        setOpenForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this homepage section?')) {
            try {
                await catalogApi.deleteHomePageSection(id);
                fetchHomePageSections();
                alert('Homepage section deleted successfully!');
            } catch (error) {
                console.error('Failed to delete homepage section', error);
                alert('Failed to delete homepage section');
            }
        }
    };

    const getSectionName = (row) => {
        if (row?.section?.name) return row.section.name;
        const sectionId = row?.sectionId || row?.section?.id;
        if (!sectionId) return 'N/A';
        const section = sections.find((item) => item.id === sectionId);
        return section?.name || sectionId;
    };

    const getProductCount = (row) => {
        const list = Array.isArray(row?.productIds)
            ? row.productIds
            : (Array.isArray(row?.productId) ? row.productId : []);
        return list.length;
    };

    const getRowFromValueGetterArgs = (...args) => {
        if (args[1] && typeof args[1] === 'object') {
            return args[1];
        }
        const firstArg = args[0];
        if (firstArg && typeof firstArg === 'object') {
            return firstArg.row || firstArg;
        }
        return undefined;
    };

    const columns = useMemo(() => [
        {
            field: 'title',
            headerName: 'Title',
            flex: 1,
            minWidth: 200
        },
        {
            field: 'sectionName',
            headerName: 'Section',
            flex: 0.9,
            minWidth: 180,
            valueGetter: (...args) => getSectionName(getRowFromValueGetterArgs(...args))
        },
        {
            field: 'displayOrder',
            headerName: 'Order',
            flex: 0.4,
            minWidth: 100
        },
        {
            field: 'productCount',
            headerName: 'Products',
            flex: 0.5,
            minWidth: 120,
            valueGetter: (...args) => getProductCount(getRowFromValueGetterArgs(...args))
        },
        {
            field: 'isActive',
            headerName: 'Status',
            flex: 0.5,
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
    ], [sections]);

    return (
        <MainCard title="Home Page Sections">
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    sx={{ background: '#cec9d8', color: '#073C54' }}
                >
                    Add Home Page Section
                </Button>
            </Box>
            <TableComponent
                filteredRows={rows}
                columns={columns}
                tableType="simple"
                isLoading={isLoading}
            />
            <HomePageSectionForm
                open={openForm}
                onClose={() => setOpenForm(false)}
                onSuccess={fetchHomePageSections}
                initialData={selectedRow}
                sections={sections}
            />
        </MainCard>
    );
}
