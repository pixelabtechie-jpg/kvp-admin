import { useEffect, useState } from "react";
import { Box, Button, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

import MainCard from "ui-component/cards/MainCard";
import TableComponent from "ui-component/TableComponent";
import catalogApi from "api/catalog";
import AttributeSetForm from "./AttributeSetsForm";

export default function AttributeSets() {
  const [rows, setRows] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [openForm, setOpenForm] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const fetchAttributeSets = async () => {
    setLoading(true);
    try {
      const res = await catalogApi.getAllAttributeSets();
      setRows(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttributeSets();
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
    if (!window.confirm("Delete this attribute set?")) return;
    await catalogApi.deleteAttributeSet(id);
    fetchAttributeSets();
  };

  const columns = [
    { field: "attributeName", headerName: "Attribute", flex: 1 },
    { field: "value", headerName: "Value", flex: 1 },
    {
      field: "actions",
      headerName: "Actions",
      flex: 0.5,
      sortable: false,
      renderCell: (params) => (
        <Box sx={{ display: "flex", gap: 1 }}>
          <IconButton onClick={() => handleEdit(params.row)}>
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton onClick={() => handleDelete(params.row.id)}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      )
    }
  ];

  return (
    <MainCard title="Attribute Sets">
      <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAdd}
          sx={{ background: "#cec9d8", color: "#073C54" }}
        >
          Add Attribute Set
        </Button>
      </Box>

      <TableComponent
        filteredRows={rows}
        columns={columns}
        tableType="simple"
        isLoading={isLoading}
      />

      <AttributeSetForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSuccess={fetchAttributeSets}
        initialData={selectedRow}
      />
    </MainCard>
  );
}
