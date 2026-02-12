import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ParkingProvider } from './context/ParkingContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EntryExit from './pages/EntryExit';
import Booking from './pages/Booking';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ParkingProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="entry-exit" element={<EntryExit />} />
              <Route path="booking" element={<Booking />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </ParkingProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
