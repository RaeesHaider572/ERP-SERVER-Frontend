// src/components/Customers/Customers.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  Typography,
  TextField,
  IconButton,
  Tooltip,
  Chip,
  Avatar,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  useTheme,
  alpha,
  Snackbar,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Male as MaleIcon,
  Female as FemaleIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  ViewList as TableViewIcon,
  ViewModule as CardViewIcon,
  Visibility as ViewIcon,
  Download as ExportIcon,
  Refresh as RefreshIcon,
} from "@mui/icons-material";
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../../services/customerService";
import CustomersTable from "./CustomersTable";
import CustomerForm from "./CustomerForm";
import CustomerStats from "./CustomerStats";
import CustomerDetailView from "./CustomerDetailView";

function Customers() {
  const theme = useTheme();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDetailView, setShowDetailView] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [viewMode, setViewMode] = useState("table"); // "table" or "card"
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    gender: "",
    city: "",
    country: "",
  });
  const [sortConfig, setSortConfig] = useState({
    key: "CustomerID",
    direction: "asc",
  });

  // Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Form state
  const [form, setForm] = useState({
    FullName: "",
    Email: "",
    Phone: "",
    CNIC: "",
    SDW: "",
    Gender: "",
    Address: "",
  });

  // Fetch customers
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getCustomers();

      // Handle different API response structures
      let customersData = [];

      if (Array.isArray(response.data)) {
        // Response is directly an array
        customersData = response.data;
      } else if (response.data && Array.isArray(response.data.data)) {
        // Response is { data: [...] }
        customersData = response.data.data;
      } else if (response.data && typeof response.data === 'object') {
        // Response is { data: { ... } } - try to extract array
        if (Array.isArray(response.data.customers)) {
          customersData = response.data.customers;
        } else if (Array.isArray(response.data.items)) {
          customersData = response.data.items;
        } else {
          // If we can't find an array, log and use empty
          console.warn("Unexpected API response structure:", response.data);
          customersData = [];
        }
      }

      // Ensure we have an array
      if (!Array.isArray(customersData)) {
        customersData = [];
      }

      setCustomers(customersData);
    } catch (err) {
      setError("Error fetching customers. Please try again.");
      showSnackbarMessage("Error fetching customers", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Show snackbar
  const showSnackbarMessage = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  // Handle snackbar close
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Form validation state
  const [formErrors, setFormErrors] = useState({});

  // Form validation
  const validateForm = () => {
    const errors = {};
    if (!form.FullName?.trim()) errors.FullName = "Full Name is required";
    if (form.Email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.Email)) {
      errors.Email = "Please enter a valid email address";
    }
    if (!form.Phone?.trim()) errors.Phone = "Phone is required";
    if (!form.CNIC?.trim()) errors.CNIC = "CNIC is required";
    setFormErrors(errors);
    return errors;
  };

  // Handle form submission
const handleSubmit = async () => {
  const errors = validateForm();
  if (Object.keys(errors).length > 0) {
    showSnackbarMessage("Please fill in required fields correctly", "error");
    return;
  }

  try {
    if (editingCustomer) {
      await updateCustomer(editingCustomer.CustomerID, form); // ✅ MRN format
      showSnackbarMessage("Customer updated successfully!", "success");
    } else {
      await createCustomer(form);
      showSnackbarMessage("Customer created successfully!", "success");
    }

    setShowModal(false);
    resetForm();
    fetchCustomers();
  } catch (err) {
    const errorMsg = err.response?.data?.message || "Error saving customer";
    showSnackbarMessage(errorMsg, "error");
  }
};


  // Handle view
  const handleView = (customer) => {
    setSelectedCustomer(customer);
    setShowDetailView(true);
  };

  // Handle edit
  const handleEdit = (customer) => {
  setEditingCustomer(customer);

  setForm({
    FullName: customer.FullName || "",
    Email: customer.Email || "",
    Phone: customer.Phone || "",
    CNIC: customer.CNIC || "",
    SDW: customer.SDW || "",
    Gender: customer.Gender || "",
    Address: customer.Address || "",
  });

  setShowModal(true);
};



  // Handle delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      try {
        await deleteCustomer(id);
        showSnackbarMessage("Customer deleted successfully!", "success");
        fetchCustomers();
      } catch (err) {
        showSnackbarMessage("Error deleting customer", "error");
      }
    }
  };

  // Handle export
  const handleExport = () => {
    try {
      const csvContent = [
        ["ID", "Name", "Email", "Phone", "CNIC", "Gender", "City", "Country"],
        ...filteredAndSortedCustomers.map((c) => [
          c.CustomerID || "",
          c.Name || "",
          c.Email || "",
          c.Phone || "",
          c.CNIC || "",
          c.Gender || "",
          c.City || "",
          c.Country || "",
        ]),
      ]
        .map((row) => row.map((cell) => `"${cell}"`).join(","))
        .join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `customers_${new Date().toISOString().split("T")[0]}.csv`);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showSnackbarMessage("Customers exported successfully!", "success");
    } catch (err) {
      showSnackbarMessage("Error exporting customers", "error");
    }
  };

  // Reset form
const resetForm = () => {
  setForm({
    FullName: "",
    Email: "",
    Phone: "",
    CNIC: "",
    SDW: "",
    Gender: "",
    Address: "",
  });

  setEditingCustomer(null);
  setFormErrors({});
};




  // Handle search
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle filter changes
  const handleFilterChange = (filterName, value) => {
    setFilters({ ...filters, [filterName]: value });
  };

  // Handle sort
  const handleSort = (key) => {
    setSortConfig({
      key,
      direction:
        sortConfig.key === key && sortConfig.direction === "asc"
          ? "desc"
          : "asc",
    });
  };

  // Filter and sort customers - SAFE VERSION
  const filteredAndSortedCustomers = Array.isArray(customers)
    ? customers
      .filter((customer) => {
        if (!customer || typeof customer !== 'object') return false;

        // Search filter
        const matchesSearch = searchTerm
          ? Object.values(customer).some((value) => {
            if (value == null) return false;
            return value.toString().toLowerCase().includes(searchTerm.toLowerCase());
          })
          : true;

        // Gender filter
        const matchesGender = !filters.gender || customer.Gender === filters.gender;

        // City filter
        const matchesCity = !filters.city || customer.City === filters.city;

        // Country filter
        const matchesCountry = !filters.country || customer.Country === filters.country;

        return matchesSearch && matchesGender && matchesCity && matchesCountry;
      })
      .sort((a, b) => {
        if (!sortConfig.key) return 0;

        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue == null && bValue == null) return 0;
        if (aValue == null) return 1;
        if (bValue == null) return -1;

        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      })
    : [];

  // Get unique values for filters - SAFE VERSION
  const uniqueCities = Array.isArray(customers)
    ? [...new Set(customers
      .map((c) => c?.City)
      .filter(Boolean)
      .sort())]
    : [];

  const uniqueCountries = Array.isArray(customers)
    ? [...new Set(customers
      .map((c) => c?.Country)
      .filter(Boolean)
      .sort())]
    : [];

  const uniqueGenders = Array.isArray(customers)
    ? [...new Set(customers
      .map((c) => c?.Gender)
      .filter(Boolean)
      .sort())]
    : [];

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="xxl" sx={{ py: { xs: 2, sm: 3, md: 0 }, px: { xs: 2, sm: 3, md: 0 }, }} >
      {/* Debug: Show API response structure */}
      {/* <Alert severity="info" sx={{ mb: 2 }}>
        Customers data type: {Array.isArray(customers) ? 'Array' : typeof customers}
        <br />
        Customers length: {Array.isArray(customers) ? customers.length : 'N/A'}
      </Alert> */}

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Statistics Cards */}
      <Box sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
        <CustomerStats customers={customers} />
      </Box>

      {/* Header Section */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 },
          mb: { xs: 2, sm: 3 },
          borderRadius: 3,
          background: `linear-gradient(135deg, ${alpha(
            theme.palette.primary.main,
            0.1
          )} 0%, ${alpha(theme.palette.primary.light, 0.05)} 100%)`,
          border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
              Customer Management
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage and organize your customer database
            </Typography>
          </Grid>
          <Grid item xs={12} md={6} sx={{ display: "flex", gap: 1, justifyContent: { md: "flex-end" }, flexWrap: "wrap" }}>
            <Tooltip title="Refresh">
              <IconButton
                onClick={fetchCustomers}
                sx={{
                  border: `1px solid ${theme.palette.divider}`,
                  "&:hover": { backgroundColor: alpha(theme.palette.primary.main, 0.1) },
                }}
              >
                <RefreshIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Export CSV">
              <IconButton
                onClick={handleExport}
                disabled={filteredAndSortedCustomers.length === 0}
                sx={{
                  border: `1px solid ${theme.palette.divider}`,
                  "&:hover": { backgroundColor: alpha(theme.palette.success.main, 0.1) },
                }}
              >
                <ExportIcon />
              </IconButton>
            </Tooltip>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => {
                resetForm();
                setShowModal(true);
              }}
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
                "&:hover": {
                  boxShadow: "0 6px 20px rgba(99, 102, 241, 0.4)",
                },
              }}
            >
              Add New Customer
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Search and Filters Section */}
      <Paper sx={{
        p: { xs: 2, sm: 3 },
        mb: { xs: 2, sm: 3 },
        borderRadius: 2
      }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search customers by name, email, phone, etc..."
              value={searchTerm}
              onChange={handleSearch}
              variant="outlined"
              size="small"
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: "text.secondary" }} />,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Gender</InputLabel>
                <Select
                  value={filters.gender}
                  label="Gender"
                  onChange={(e) => handleFilterChange("gender", e.target.value)}
                >
                  <MenuItem value="">All Genders</MenuItem>
                  {uniqueGenders.map((gender) => (
                    <MenuItem key={gender} value={gender}>
                      {gender}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>City</InputLabel>
                <Select
                  value={filters.city}
                  label="City"
                  onChange={(e) => handleFilterChange("city", e.target.value)}
                >
                  <MenuItem value="">All Cities</MenuItem>
                  {uniqueCities.map((city) => (
                    <MenuItem key={city} value={city}>
                      {city}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Country</InputLabel>
                <Select
                  value={filters.country}
                  label="Country"
                  onChange={(e) => handleFilterChange("country", e.target.value)}
                >
                  <MenuItem value="">All Countries</MenuItem>
                  {uniqueCountries.map((country) => (
                    <MenuItem key={country} value={country}>
                      {country}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                variant="outlined"
                startIcon={<FilterIcon />}
                onClick={() =>
                  setFilters({ gender: "", city: "", country: "" })
                }
                size="small"
              >
                Clear Filters
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Customers Table */}
      <CustomersTable
        customers={filteredAndSortedCustomers}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
        sortConfig={sortConfig}
        onSort={handleSort}
      />

      {/* Customer Detail View */}
      <CustomerDetailView
        customer={selectedCustomer}
        open={showDetailView}
        onClose={() => {
          setShowDetailView(false);
          setSelectedCustomer(null);
        }}
        onEdit={handleEdit}
      />

      {/* Add/Edit Modal */}
      <Dialog
        open={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle sx={{ borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            {editingCustomer ? "Edit Customer" : "Add New Customer"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {editingCustomer
              ? "Update customer information"
              : "Fill in customer details"}
          </Typography>
        </DialogTitle>

        <DialogContent sx={{ pt: 3 }}>
          <CustomerForm
            form={form}
            handleChange={handleChange}
            errors={formErrors}
          />
        </DialogContent>

        <DialogActions sx={{ p: 3, borderTop: `1px solid ${theme.palette.divider}` }}>
          <Button
            onClick={() => {
              setShowModal(false);
              resetForm();
            }}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            }}
          >
            {editingCustomer ? "Update Customer" : "Create Customer"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default Customers;