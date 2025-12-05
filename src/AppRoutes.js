import React from "react";
import { Routes, Route } from "react-router-dom";

import CustomerLayout from "./layouts/Customer/CustomerLayOut";

import Home from "./layouts/Customer/Home";
import Menu from "./components/common/Menu";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";

import AdminLayout from "./layouts/Admin/AdminLayout";
import AdminDashboard from "./pages/dashboard/AdminDashboard";

import ManagerDashboard from "./pages/dashboard/ManagerDashboard";
import StaffDashboard from "./pages/staff/StaffDashboard";
import AdminMenu from "./layouts/dashboard/MenuItem";
import ProtectedRoute from "./components/common/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* CUSTOMER LAYOUT (Header + Footer) */}
      <Route element={<CustomerLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
      </Route>

      {/* AUTH (không dùng layout Customer) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ADMIN */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="ADMIN">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="menu" element={<AdminMenu />} />
        <Route path="dashboard" element={<AdminDashboard />} />
      </Route>

      {/* MANAGER */}
      <Route
        path="/manager/dashboard"
        element={
          <ProtectedRoute role="MANAGER">
            <ManagerDashboard />
          </ProtectedRoute>
        }
      />

      {/* STAFF */}
      <Route
        path="/staff/dashboard"
        element={
          <ProtectedRoute role="STAFF">
            <StaffDashboard />
          </ProtectedRoute>
        }
      />

      {/* NO ACCESS */}
      <Route path="/unauthorized" element={<h2>Unauthorized</h2>} />
    </Routes>
  );
};

export default AppRoutes;
