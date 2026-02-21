import { DataGrid } from "@mui/x-data-grid";
import {
    Paper,
    Box,
    TextField,
    MenuItem,
    Typography,
} from "@mui/material";

/**
 * TableComponent - Generic reusable table for both consent and tenant data
 * @param {Array} filteredRows - Array of transformed rows to display
 * @param {Array} columns - Column definitions for DataGrid
 * @param {string} statusFilter - Current status filter value
 * @param {function} setStatusFilter - Function to update status filter
 * @param {string} hiTypesFilter - Current hiTypes filter value
 * @param {function} setHiTypesFilter - Function to update hiTypes filter
 * @param {Array} uniqueHiTypes - Array of unique health info types
 * @param {string} tableType - Type of table: 'consent' or 'tenant' (optional)
 */
export default function TableComponent({
    onRowClick,
    setHiTypesFilter,
    setStatusFilter,
    filteredRows,
    uniqueHiTypes,
    statusFilter,
    hiTypesFilter,
    columns,
    tableType = 'consent',
    isLoading = false
}) {
    // Check if we have data and valid columns
    const hasData = Array.isArray(filteredRows) && filteredRows.length > 0;
    const hasColumns = Array.isArray(columns) && columns.length > 0;

    console.log(filteredRows,'ffff')
    return (
        <Box sx={{ width: "100%" }}>
            {/* Filters - Only show for consent table with hiTypes */}
            {tableType === 'consent' && uniqueHiTypes && (
                <Paper sx={{ p: 2, mb: 2, display: "flex", gap: 2, flexWrap: "wrap" }}>
                    {/* Status Filter */}
                    <TextField
                        select
                        size="small"
                        label="Status"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        sx={{ width: 180 }}
                    >
                        <MenuItem value="All">All Status</MenuItem>
                        <MenuItem value="INITIATED">Initiated</MenuItem>
                        <MenuItem value="GRANTED">Granted</MenuItem>
                        <MenuItem value="PENDING">Pending</MenuItem>
                        <MenuItem value="EXPIRED">Expired</MenuItem>
                        <MenuItem value="REVOKED">Revoked</MenuItem>
                        <MenuItem value="DENIED">Denied</MenuItem>
                    </TextField>

                    {/* HI Types Filter */}
                    <TextField
                        select
                        size="small"
                        label="Health Info Type"
                        value={hiTypesFilter}
                        onChange={(e) => setHiTypesFilter(e.target.value)}
                        sx={{ width: 200 }}
                    >
                        <MenuItem value="All">All Types</MenuItem>
                        {uniqueHiTypes?.map((type) => (
                            <MenuItem key={type} value={type}>
                                {type}
                            </MenuItem>
                        ))}
                    </TextField>
                </Paper>
            )}

            {/* Table */}
            <Paper sx={{ height: 500, width: "100%", overflow: "hidden" }}>
                {isLoading ? (
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                        }}
                    >
                        <Typography color="text.secondary">Loading...</Typography>
                    </Box>
                ) : hasData && hasColumns ? (
                    <DataGrid
                        onRowClick={onRowClick}
                        rows={filteredRows}
                        columns={columns}
                        pageSizeOptions={[5, 10, 25]}
                        initialState={{
                            pagination: {
                                paginationModel: { pageSize: 5 },
                            },
                        }}
                        disableColumnFilter
                        disableDensitySelector
                        disableColumnSelector
                        sx={{
                            border: 0,
                            "& .MuiDataGrid-columnHeaders": {
                                backgroundColor: "#fafafa",
                                fontWeight: 600,
                            },
                        }}
                    />
                ) : (
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                        }}
                    >
                        <Typography color="text.secondary">
                            {!hasColumns ? "No columns defined" : "No data available"}
                        </Typography>
                    </Box>
                )}
            </Paper>
        </Box>
    );
}
