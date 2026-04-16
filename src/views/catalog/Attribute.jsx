import { useEffect, useState } from 'react';

// material-ui
import { Box, Button, IconButton } from '@mui/material';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import Chip from '@mui/material/Chip';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import AttributeForm from './AttributeForm';
import catalogApi from 'api/catalog';

export default function Attributes() {
    const [isLoading, setLoading] = useState(true);
    const [rows, setRows] = useState([]);
    const [openForm, setOpenForm] = useState(false);
    const [selectedAttribute, setSelectedAttribute] = useState(null);

    const fetchAttributes = async () => {
        setLoading(true);
        try {
            const response = await catalogApi.getAllAttributes();
            console.log(response,'loppp')
            // API returns {statusCode, status, message, data}
            // Extract the data array from the response
            setRows(response.data || []);
        } catch (error) {
            console.error("Failed to fetch attributes", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAttributes();
    }, []);

    const handleAdd = () => {
        setSelectedAttribute(null);
        setOpenForm(true);
    };

    const handleEdit = (row) => {
        setSelectedAttribute(row);
        setOpenForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this attribute? This may affect products using this attribute.")) {
            try {
                await catalogApi.deleteAttribute(id);
                fetchAttributes();
                alert("Attribute deleted successfully!");
            } catch (error) {
                console.error("Failed to delete attribute", error);
                alert("Failed to delete attribute");
            }
        }
    };

    // Helper to display attribute values as chips
    const renderAttributeValues = (values) => {
        if (!values || values.length === 0) return 'No values';
        
        const displayedValues = values.slice(0, 3);
        const remainingCount = values.length - 3;
        
        return (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {displayedValues.map((value, index) => (
                    <Chip 
                        key={index} 
                        label={value} 
                        size="small" 
                        variant="outlined"
                        sx={{ fontSize: '0.75rem' }}
                    />
                ))}
                {remainingCount > 0 && (
                    <Chip 
                        label={`+${remainingCount}`} 
                        size="small" 
                        variant="outlined"
                        sx={{ fontSize: '0.75rem', opacity: 0.7 }}
                    />
                )}
            </Box>
        );
    };

    const columns = [
        {
            field: "name",
            headerName: "Attribute Name",
            flex: 1,
            minWidth: 150,
        },
        {
            field: "description",
            headerName: "Description",
            flex: 1.5,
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
                    <IconButton 
                        size="small" 
                        title="Delete" 
                        onClick={() => handleDelete(params.row.id)}
                        disabled={params.row.isSystem} // Prevent deletion of system attributes
                    >
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                </Box>
            ),
        },
    ];

    return (
        <MainCard title="Attribute Management">
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    sx={{ background: "#cec9d8", color: "#073C54" }}
                >
                    Add Attribute
                </Button>
            </Box>
            <TableComponent
                filteredRows={rows}
                columns={columns}
                tableType="simple"
              
            />
            <AttributeForm
                open={openForm}
                onClose={() => setOpenForm(false)}
                onSuccess={fetchAttributes}
                initialData={selectedAttribute}
            />
        </MainCard>
    );
}