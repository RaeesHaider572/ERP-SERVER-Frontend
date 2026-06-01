import React from "react";
import { Grid, Paper, Typography, Box, useTheme, alpha } from "@mui/material";
import {
  People as PeopleIcon,
  Male as MaleIcon,
  Female as FemaleIcon,
  Public as CountryIcon,
} from "@mui/icons-material";

const CustomerStats = ({ customers = [] }) => {
  const theme = useTheme();
  const safeCustomers = Array.isArray(customers) ? customers : [];

  const stats = {
    total: safeCustomers.length,
    male: safeCustomers.filter((c) => c?.Gender?.toLowerCase() === "male").length,
    female: safeCustomers.filter((c) => c?.Gender?.toLowerCase() === "female").length,
    countries: new Set(safeCustomers.map((c) => c?.Country).filter(Boolean)).size,
  };

  const statCards = [
    {
      title: "Total Customers",
      value: stats.total,
      icon: <PeopleIcon />,
      color: theme.palette.primary.main,
      bgGradient: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.primary.light, 0.05)} 100%)`,
    },
    {
      title: "Male Customers",
      value: stats.male,
      icon: <MaleIcon />,
      color: theme.palette.info.main,
      bgGradient: `linear-gradient(135deg, ${alpha(theme.palette.info.main, 0.1)} 0%, ${alpha(theme.palette.info.light, 0.05)} 100%)`,
    },
    {
      title: "Female Customers",
      value: stats.female,
      icon: <FemaleIcon />,
      color: theme.palette.secondary.main,
      bgGradient: `linear-gradient(135deg, ${alpha(theme.palette.secondary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.light, 0.05)} 100%)`,
    },
    {
      title: "Countries",
      value: stats.countries,
      icon: <CountryIcon />,
      color: theme.palette.success.main,
      bgGradient: `linear-gradient(135deg, ${alpha(theme.palette.success.main, 0.1)} 0%, ${alpha(theme.palette.success.light, 0.05)} 100%)`,
    },
  ];

  return (
    <Grid container spacing={{ xs: 2, sm: 3 }}>
      {statCards.map((stat, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              background: stat.bgGradient,
              border: `1px solid ${alpha(stat.color, 0.2)}`,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: `0 8px 24px ${alpha(stat.color, 0.2)}`,
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>
                  {stat.title}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: stat.color,
                  }}
                >
                  {stat.value}
                </Typography>
              </Box>
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: alpha(stat.color, 0.1),
                  color: stat.color,
                }}
              >
                {stat.icon}
              </Box>
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default CustomerStats;

