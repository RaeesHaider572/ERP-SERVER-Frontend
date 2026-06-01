import React from "react";
import {
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  useTheme,
  alpha,
} from "@mui/material";
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  CreditCard as CNICIcon,
  Group as SDWIcon,
  LocationOn as LocationIcon,
  Male as MaleIcon,
  Female as FemaleIcon,
} from "@mui/icons-material";

const CustomerForm = ({ form, handleChange, errors = {} }) => {
  const theme = useTheme();

  const fields = [
    {
      name: "FullName",        // Exact database column name
      label: "Full Name",
      icon: <PersonIcon />,
      xs: 12,
      sm: 6,
      required: true,
      placeholder: "Enter full name",
    },
    {
      name: "Email",           // Exact database column name
      label: "Email Address",
      type: "email",
      icon: <EmailIcon />,
      xs: 12,
      sm: 6,
      required: false,        // Email is NULLable in database
      placeholder: "Enter email address (optional)",
    },
    {
      name: "Phone",          // Exact database column name
      label: "Phone Number",
      icon: <PhoneIcon />,
      xs: 12,
      sm: 6,
      required: true,
      placeholder: "Enter phone number",
    },
    {
      name: "CNIC",           // Exact database column name
      label: "CNIC",
      icon: <CNICIcon />,
      xs: 12,
      sm: 6,
      required: true,
      placeholder: "Enter CNIC number",
    },
    {
      name: "SDW",            // Exact database column name
      label: "S/D/W of",
      icon: <SDWIcon />,
      xs: 12,
      sm: 6,
      required: false,       // SDW is NULLable in database
      placeholder: "Enter father/husband name (optional)",
    },
    {
      name: "Gender",         // Exact database column name
      label: "Gender",
      type: "select",
      options: ["Male", "Female"],
      icons: {
        Male: <MaleIcon />,
        Female: <FemaleIcon />,
      },
      xs: 12,
      sm: 6,
      required: false,       // Gender is NULLable in database
    },
    {
      name: "Address",        // Exact database column name
      label: "Address",
      multiline: true,
      rows: 2,
      icon: <LocationIcon />,
      xs: 12,
      required: false,       // Address is NULLable in database
      placeholder: "Enter full address (optional)",
    },
  ];

  return (
    <Grid container spacing={2}>
      {fields.map((field) => (
        <Grid item xs={field.xs} sm={field.sm} key={field.name}>
          {field.type === "select" ? (
            <FormControl fullWidth>
              <InputLabel>{field.label}</InputLabel>
              <Select
                name={field.name}
                value={form[field.name] || ""}
                onChange={handleChange}
                label={field.label}
                startAdornment={
                  field.icon && (
                    <Box sx={{ mr: 1, color: "text.secondary", display: "flex", alignItems: "center" }}>
                      {field.icon}
                    </Box>
                  )
                }
              >
                <MenuItem value="">
                  <em>Gender</em>
                </MenuItem>
                {field.options.map((option) => (
                  <MenuItem key={option} value={option}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      {field.icons && field.icons[option]}
                      {option}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          ) : (
            <TextField
              fullWidth
              name={field.name}
              label={field.label}
              value={form[field.name] || ""}
              onChange={handleChange}
              type={field.type || "text"}
              multiline={field.multiline}
              rows={field.rows}
              required={field.required}
              placeholder={field.placeholder}
              error={!!errors[field.name]}
              helperText={errors[field.name]}
              InputProps={{
                startAdornment: field.icon && (
                  <Box sx={{ mr: 1, color: "text.secondary", display: "flex", alignItems: "center" }}>
                    {field.icon}
                  </Box>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: theme.palette.background.paper,
                  "&:hover": {
                    backgroundColor: alpha(theme.palette.primary.main, 0.02),
                  },
                },
              }}
            />
          )}
        </Grid>
      ))}
    </Grid>
  );
};

export default CustomerForm;