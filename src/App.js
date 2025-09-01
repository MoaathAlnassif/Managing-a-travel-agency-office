import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";

import AdminLogin from "./components/AdminLogin";
import UsersList from "./pages/UsersList";
import UserDetails from "./pages/UserDetails";
import FlightList from "./pages/FlightList";
import Sidebar from "./components/SideBar";
import EditFlight from "./pages/EditFlight";
import AddFlight from "./pages/AddFlight";
import FlightDetails from "./pages/FlightDetails";
import VisaList from "./pages/VisaList";
import AddVisa from "./pages/AddVisa";
import EditVisa from "./pages/EditVisa";
import VisaDetails from "./pages/VisaDetails";
import HajTripsList from "./pages/HajTripsList";
import AddHajTrip from "./pages/AddHajTrip";
import EditHajTrip from './pages/EditHajTrip';
import HajTripDetails from './pages/HajTripDetails';
import BookingsList from "./pages/BookingsList";
import BookingDetails from "./pages/BookingDetails";
import VisaBookingsList from "./pages/VisaBookingsList";
import PassportRequestsList from "./pages/PassportRequestsList";
import TicketRequestsList from "./pages/TicketRequestsList";
import HajBookingsList from "./pages/HajBookingsList";
import TopBar from "./components/TopBar";
import NotificationsPage from "./pages/NotificationsPage";
import PassportDetails from "./pages/PassportDetails";

import "./App.css";
import DriversList from "./pages/DriverList";
import DriverDetails from "./pages/DriverDetails";
import AddDriver from "./pages/AddDriver";

const AppContent = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/";
  const isNotificationsPage = location.pathname === "/notifications";

  const [refreshTrigger, setRefreshTrigger] = useState(false);

  const triggerRefresh = () => setRefreshTrigger(prev => !prev);

  return (
    <div className="app-container">
      {!isLoginPage && <Sidebar />}
      <div className="app-content">
        {!isLoginPage && !isNotificationsPage && (
          <TopBar refreshTrigger={refreshTrigger} />
        )}
        <Routes>
          <Route path="/" element={<AdminLogin />} />
          <Route path="/userlist" element={<UsersList />} />
          <Route path="/userdetails/:userId" element={<UserDetails />} />
          <Route path="/flights" element={<FlightList />} />
          <Route path="/edit-flight/:id" element={<EditFlight />} />
          <Route path="/add-flight" element={<AddFlight />} />
          <Route path="/flight/:id" element={<FlightDetails />} />
          <Route path="/visas" element={<VisaList />} />
          <Route path="/addvisa" element={<AddVisa />} />
          <Route path="/updatevisa/:id" element={<EditVisa />} />
          <Route path="/visadetails/:id" element={<VisaDetails />} />
          <Route path="/haj-trips" element={<HajTripsList />} />
          <Route path="/add-haj-trip" element={<AddHajTrip />} />
          <Route path="/updatetrip/:id" element={<EditHajTrip />} />
          <Route path="/haj-trips/:id" element={<HajTripDetails />} />
          <Route path="/reservations" element={<BookingsList />} />
          <Route path="/bookings/:id" element={<BookingDetails />} />
          <Route path="/visa-requests" element={<VisaBookingsList />} />
          <Route path="/passports" element={<PassportRequestsList />} />
          <Route path="/tickets" element={<TicketRequestsList />} />
          <Route path="/haj-bookings" element={<HajBookingsList />} />
          <Route path="/passports/:id" element={<PassportDetails />} />
          <Route path="/driverlist" element={<DriversList />} />
          <Route path="/driverdetails/:id" element={<DriverDetails />} />
          <Route path="/add-driver" element={<AddDriver />} />
          <Route
            path="/notifications"
            element={<NotificationsPage onNotificationsChanged={triggerRefresh} />}
          />
        </Routes>
      </div>
    </div>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;
