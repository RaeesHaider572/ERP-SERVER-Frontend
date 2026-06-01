import React, { useState } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import {
  Button,
  Menu,
  MenuItem,
  Checkbox,
  TextField,
  Divider,
  Grid,
} from "@mui/material";
import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import FilterListIcon from "@mui/icons-material/FilterList";

const ReusableDataGrid = ({
  title,
  rows,
  columns,
  loading,
  filtersConfig = [],
  onFilterChange,
}) => {
  // ================= COLUMN VISIBILITY =================
  const defaultVisibility = columns.reduce((acc, col) => {
    acc[col.field] = true;
    return acc;
  }, {});

  const [columnVisibility, setColumnVisibility] =
    useState(defaultVisibility);

  // ================= MENUS =================
  const [anchorElCols, setAnchorElCols] = useState(null);
  const [anchorElFilter, setAnchorElFilter] = useState(null);

  // ================= FILTER STATE =================
  const [filters, setFilters] = useState({});

  const handleFilterChange = (key, value) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
    onFilterChange && onFilterChange(updated);
  };

  // ================= FILTERED COLUMNS =================
  const visibleColumns = columns.filter(
    (col) => columnVisibility[col.field]
  );

  return (
    <>
      {/* HEADER */}
      <Grid container alignItems="center" sx={{ mb: 2 }}>
        <Grid item xs={6}>
          <h2>{title}</h2>
        </Grid>

        <Grid item xs={6} textAlign="right">
          {filtersConfig.length > 0 && (
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={(e) => setAnchorElFilter(e.currentTarget)}
              sx={{ mr: 1 }}
            >
              Filters
            </Button>
          )}

          <Button
            variant="contained"
            startIcon={<ViewColumnIcon />}
            onClick={(e) => setAnchorElCols(e.currentTarget)}
          >
            Columns
          </Button>
        </Grid>
      </Grid>

      {/* FILTER MENU */}
      <Menu
        anchorEl={anchorElFilter}
        open={Boolean(anchorElFilter)}
        onClose={() => setAnchorElFilter(null)}
      >
        <div style={{ padding: 10, width: 250 }}>
          <b>Filters</b>

          {filtersConfig.map((f) => (
            <TextField
              key={f.field}
              label={f.label}
              size="small"
              fullWidth
              sx={{ mt: 1 }}
              value={filters[f.field] || ""}
              onChange={(e) =>
                handleFilterChange(f.field, e.target.value)
              }
            />
          ))}

          <Divider sx={{ my: 1 }} />

          <MenuItem
            onClick={() => {
              setFilters({});
              onFilterChange && onFilterChange({});
            }}
          >
            Reset Filters
          </MenuItem>
        </div>
      </Menu>

      {/* COLUMN MENU */}
      <Menu
        anchorEl={anchorElCols}
        open={Boolean(anchorElCols)}
        onClose={() => setAnchorElCols(null)}
      >
        <div style={{ padding: 10, width: 250 }}>
          <b>Columns</b>

          {columns.map((col) => (
            <MenuItem key={col.field}>
              <Checkbox
                checked={columnVisibility[col.field]}
                onChange={(e) =>
                  setColumnVisibility({
                    ...columnVisibility,
                    [col.field]: e.target.checked,
                  })
                }
              />
              {col.headerName}
            </MenuItem>
          ))}
        </div>
      </Menu>

      {/* GRID */}
      <div style={{ height: 450, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={visibleColumns}
          loading={loading}
          slots={{ toolbar: GridToolbar }}
        />
      </div>
    </>
  );
};

export default ReusableDataGrid;