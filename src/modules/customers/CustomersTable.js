import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  IconButton,
  Tooltip,
  Avatar,
  Box,
  Typography,
  useTheme,
  alpha,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Male as MaleIcon,
  Female as FemaleIcon,
  Visibility as ViewIcon,
  PersonOutline as CustomerIcon,
} from "@mui/icons-material";

const CustomersTable = ({ customers = [], onEdit, onDelete, onView, sortConfig, onSort }) => {
  const theme = useTheme();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => setPage(0), [customers]);

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getGenderIcon = (gender) => {
    switch ((gender || "").toLowerCase()) {
      case "male":
        return <MaleIcon sx={{ color: theme.palette.info.main }} />;
      case "female":
        return <FemaleIcon sx={{ color: theme.palette.secondary.main }} />;
      default:
        return null;
    }
  };

  const columns = [
    { id: "CustomerID", label: "Customer ID", minWidth: 120, sortable: true },
    { id: "FullName", label: "Full Name", minWidth: 200, sortable: true },
    { id: "SDW", label: "SDW", minWidth: 150, sortable: true },
    { id: "Email", label: "Email", minWidth: 200, sortable: true },
    { id: "Phone", label: "Phone", minWidth: 150, sortable: true },
    { id: "CNIC", label: "CNIC", minWidth: 150, sortable: true },
    { id: "Gender", label: "Gender", minWidth: 100, sortable: true },
    { id: "Address", label: "Address", minWidth: 200, sortable: true },
    { id: "actions", label: "Actions", minWidth: 120, align: "right", sortable: false },
  ];

  const safeCustomers = Array.isArray(customers) ? customers : [];

  const sortedCustomers = [...safeCustomers].sort((a, b) => {
    if (!sortConfig?.key) return 0;
    const aValue = a?.[sortConfig.key];
    const bValue = b?.[sortConfig.key];
    if (aValue == null) return 1;
    if (bValue == null) return -1;
    if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  const paginatedCustomers = sortedCustomers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Paper sx={{ width: "100%", overflow: "hidden", borderRadius: 2 }}>
      <TableContainer sx={{ maxHeight: "70vh", overflowX: "auto" }}>
        <Table size="small" stickyHeader>
          <TableHead>
            <TableRow sx={{ backgroundColor: alpha(theme.palette.primary.main, 0.05), }} >
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align || "left"}
                  sx={{
                    fontWeight: 600,
                    fontSize: "0.8125rem",
                    whiteSpace: "nowrap",
                  }}
                >
                  {column.sortable ? (
                    <TableSortLabel
                      active={sortConfig?.key === column.id}
                      direction={
                        sortConfig?.key === column.id
                          ? sortConfig.direction
                          : "asc"
                      }
                      onClick={() => onSort && onSort(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedCustomers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 4 }}>
                  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                    <CustomerIcon sx={{ fontSize: 48, color: "text.secondary", opacity: 0.5 }} />
                    <Typography variant="body1" color="text.secondary">
                      No customers found
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              paginatedCustomers.map((customer) => {
                const customerId = customer.CustomerID;

                return (
                  <TableRow
                    key={customerId}
                    hover
                    sx={{
                      "&:nth-of-type(even)": {
                        backgroundColor: alpha(theme.palette.action.hover, 0.02),
                      },
                    }}
                  >
                    {columns.map((column) => {
                      if (column.id === "actions") {
                        return (
                          <TableCell key={column.id} align="right">
                            <Box sx={{ display: "flex", gap: 0.5, justifyContent: "flex-end" }}>
                              {onView && (
                                <Tooltip title="View">
                                  <IconButton size="small" onClick={() => onView(customer)} sx={{ color: theme.palette.primary.main }}>
                                    <ViewIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              )}
                              {onEdit && (
                                <Tooltip title="Edit">
                                  <IconButton size="small" onClick={() => onEdit(customer)} sx={{ color: theme.palette.info.main }}>
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              )}
                              {onDelete && (
                                <Tooltip title="Delete">
                                  <IconButton size="small" onClick={() => onDelete(customerId)} sx={{ color: theme.palette.error.main }}>
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              )}
                            </Box>
                          </TableCell>
                        );
                      }

                      const value = customer[column.id] ?? customer[column.id.toLowerCase()] ?? "-";

                      let displayValue = value ?? "-";
                      if (column.id === "Gender" && value) displayValue = value;

                      return (
                        <TableCell key={column.id} align={column.align} sx={{ fontWeight: 400, whiteSpace: "nowrap" }}>
                          {column.id === "Gender" ? (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                              {getGenderIcon(value)}
                              <Typography variant="body2">{value || "N/A"}</Typography>
                            </Box>
                          ) : column.id === "FullName" ? (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main, width: 32, height: 32 }}>
                                {value?.charAt(0) || "C"}
                              </Avatar>
                              <Typography variant="body2">{value}</Typography>
                            </Box>
                          ) : (
                            <Typography variant="body2">{displayValue}</Typography>
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={safeCustomers.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
      />
    </Paper>
  );
};

export default CustomersTable;
