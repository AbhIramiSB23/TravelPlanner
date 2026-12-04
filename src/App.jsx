
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';

import theme from './theme';
import { TripProvider } from './context/TripContext';

import Login from './Pages/Login';
import Home from './Pages/Home';
import Dashboard from './Pages/Dashboard';
import MyTrip from './Pages/MyTrip';
import CreateTrip from './Pages/CreateTrip';
import EditTrip from './Pages/EditTrip';
import TripDetails from './Pages/TripDetails';
import AdminDashboard from './Pages/AdminDashboard';
import NewTrip from './Components/NewTrip';

import Header from './Components/Header';
import Footer from './Components/Footer';

import './App.css';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <TripProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/home"
            element={<><Header /><Home /><Footer /></>}
          />

          <Route
            path="/dashboard"
            element={<><Header /><Dashboard /><Footer /></>}
          />

          <Route
            path="/my-trip"
            element={<><Header /><MyTrip /><Footer /></>}
          />

          <Route
            path="/create-trip"
            element={<><Header /><CreateTrip /><Footer /></>}
          />

          <Route
            path="/edit-trip/:id"
            element={<><Header /><EditTrip /><Footer /></>}
          />

          <Route
            path="/trip-details"
            element={<><Header /><TripDetails /><Footer /></>}
          />

          <Route
            path="/trip-details/:id"
            element={<><Header /><TripDetails /><Footer /></>}
          />

          <Route
            path="/NewTrip"
            element={<><Header /><NewTrip /><Footer /></>}
          />

          <Route
            path="/admin"
            element={<><Header /><AdminDashboard /><Footer /></>}
          />
        </Routes>
      </TripProvider>
    </ThemeProvider>
  );
}

export default App;
