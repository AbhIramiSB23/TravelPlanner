import React from 'react';
import { Route, Routes } from "react-router-dom";
import { ThemeProvider, CssBaseline, Snackbar, Alert, Box } from "@mui/material";
import theme from "./theme";
import { TripProvider, useTrips } from "./context/TripContext";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Dashboard from "./Pages/Dashboard";
import MyTrip from "./Pages/MyTrip";
import CreateTrip from "./Pages/CreateTrip";
import EditTrip from "./Pages/EditTrip";
import TripDetails from "./Pages/TripDetails";
import Login from "./Pages/Login";
import "./App.css";

const NotificationSnackbar = () => {
  const { notification, closeNotification } = useTrips();

  if (!notification) return null;

  return (
    <Snackbar
      open={Boolean(notification)}
      autoHideDuration={4000}
      onClose={closeNotification}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        onClose={closeNotification}
        severity={notification.severity || 'success'}
        variant="filled"
        sx={{
          borderRadius: '14px',
          fontWeight: 600,
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}
      >
        {notification.message}
      </Alert>
    </Snackbar>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TripProvider>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            backgroundColor: 'background.default',
          }}
        >
          <Header />
          <Box component="main" sx={{ flexGrow: 1 }}>
            <Routes>
              {/* Default route is Login page */}
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/home" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/create-trip" element={<CreateTrip />} />
              <Route path="/edit-trip/:id" element={<EditTrip />} />
              <Route path="/my-trip" element={<MyTrip />} />
              <Route path="/trip-details" element={<TripDetails />} />
              <Route path="/trip-details/:id" element={<TripDetails />} />
              {/* Fallback route */}
              <Route path="*" element={<Login />} />
            </Routes>
          </Box>
          <Footer />
          <NotificationSnackbar />
        </Box>
      </TripProvider>
    </ThemeProvider>
  );
}

export default App;
