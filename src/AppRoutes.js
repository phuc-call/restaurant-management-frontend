import React from "react";
import { Routes, Route } from "react-router-dom";

import CustomerLayout from "./layouts/Customer/CustomerLayOut";

import Home from "./layouts/Customer/Home";
import Menu from "./components/common/Menu";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";

import AdminLayout from "./layouts/Admin/AdminLayout";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import ManagerLayout from "./layouts/dashboard/ManagerLayout";
import ManagerHome from "./layouts/Manager/ManagerHome";
import EmployeeCreate from "./components/common/EmployeeCreate";
import BookingDetailPage from "./layouts/dashboard/BookingDetailContent";
import ManagerDashboard from "./pages/dashboard/ManagerDashboard";
import CreateMultipleTables from "./components/common/CreateMultipleTables";
import StaffDashboard from "./layouts/Staff/StaffDashboard";
import MyActivityLog from "./layouts/dashboard/MyActivityLog";
import AdminMenu from "./layouts/dashboard/MenuItem";
import ProtectedRoute from "./components/common/ProtectedRoute";
import TableEdit from "./components/common/TableEdit";
import ScanQR from "./components/scan/ScanQR";
import BookingLookup from "./pages/Booking/BookingLookup";
import EmployeeDetail from "./components/common/EmployeeDetail";
import BookingPage from "./pages/Booking/BookingPage";
import BookingManagerPage from "./layouts/dashboard/BookingManagerPage";
import ProfilePage from "./pages/Profile/ProfilePage";
import TableList from "./layouts/dashboard/TableList";
import StaffLayout from "./layouts/Staff/StaffLayout";
import EmployeeEdit from "./components/common/EmployeeEdit";
import ViewMenu from "./layouts/Customer/ViewMenu";
import BookingActivityPage from "./layouts/dashboard/BookingActivityPage";
import CashierPaymentScreen from "./layouts/dashboard/CashierPaymentScreen";
import EmployeeList from "./layouts/Admin/EmployeeList";
import ShiftManagement from "./layouts/Admin/ShiftManagement";
import KitchenPendingOrders from "./layouts/Staff/layouts/Kitchen/KitchenPendingOrders";
import WeeklyWorkShift from "./components/common/WeeklyWorkShift";
import KitchenWorkHistory from "./layouts/Staff/layouts/Kitchen/KitchenWorkHistory";
import KitchenReadyOrderPage from "./layouts/Staff/layouts/Kitchen/KitchenReadyOrderPage";
//chức vụ nhân viên 
import KitchenLayout from "./layouts/Staff/layouts/Kitchen/KitchenLayout";
import KitchenOrders from "./layouts/Staff/layouts/Kitchen/KitchenOrders";
import KitchenDashboard from "./layouts/Staff/KitchenDashboard";
import ProtectedPositionRoute from "./components/common/ProtectedPositionRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* CUSTOMER LAYOUT (Header + Footer) */}
      <Route element={<CustomerLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/scanQR" element={<ScanQR />} />
        <Route path="/BookingLookup" element={<BookingLookup />} />
        <Route path="/BookingPage" element={<BookingPage />} />
        <Route path="/ViewMenu" element={<ViewMenu />} />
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
        <Route path="EmployeeList">
          <Route index element={<EmployeeList />} />
          <Route path="employeeCreate" element={<EmployeeCreate />} />
          <Route path="employeeDetail/:userId" element={<EmployeeDetail />} />
        </Route>
        <Route path="employees">
          <Route path="edit/:userId" element={<EmployeeEdit />} />
        </Route>

        <Route path="tables">
          <Route index element={<TableList />} />
          <Route path="create" element={<CreateMultipleTables />} />
          <Route path=":tableId/edit" element={<TableEdit />} />
        </Route>
        {/* <Route path="employeeCreate" element={<EmployeeCreate />} /> */}
        <Route path="shift" element={<ShiftManagement />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="bookings" element={<BookingManagerPage />} />
        <Route path="bookings/:bookingId" element={<BookingDetailPage />} />
        <Route path="activity/bookings" element={<BookingActivityPage />} />


        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* MANAGER */}
      <Route
        path="/manager"
        element={
          <ProtectedRoute role="MANAGER">
            <ManagerLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<ManagerHome />} />
        <Route path="bookings" element={<BookingManagerPage />}>
        </Route>
        <Route path="menu" element={<AdminMenu />} />

        <Route path="tables" element={<TableList />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      {/* STAFF */}
      <Route
        path="/staff"
        element={
          <ProtectedRoute role="STAFF">
            <ProtectedPositionRoute position="COUNTER">
              <StaffLayout />
            </ProtectedPositionRoute>
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<StaffDashboard />} />
        <Route path="cashierPaymentScreen" element={<CashierPaymentScreen />} />
        <Route path="bookings" element={<BookingManagerPage />} />
        <Route path="tables" element={<TableList />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>


      <Route
        path="/kitchen"
        element={
          <ProtectedRoute role="STAFF">
            <ProtectedPositionRoute position="KITCHEN">
              <KitchenLayout />
            </ProtectedPositionRoute>
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<KitchenDashboard />} />
        <Route path="orders" element={<KitchenOrders />} />
        <Route path="pending" element={<KitchenPendingOrders />} />
         <Route path="readOrder" element={<KitchenReadyOrderPage />} />
        <Route path="history" element={<KitchenWorkHistory />} />

        {/* ✅ DÙNG CHUNG */}
        <Route path="profile" element={<ProfilePage />} />
      </Route>


      {/* ===== ROUTE DÙNG CHUNG CHO STAFF + KITCHEN ===== */}
      <Route
        path="/my-schedule"
        element={
          <ProtectedRoute role="STAFF">
            <WeeklyWorkShift />
          </ProtectedRoute>
        }
      />

      <Route
        path="/activity"
        element={
          <ProtectedRoute role="STAFF">
            <MyActivityLog />
          </ProtectedRoute>
        }
      />

      <Route
        path="/kitchen"
        element={
          <ProtectedRoute role="STAFF">
            <ProtectedPositionRoute position="KITCHEN">
              <KitchenLayout />
            </ProtectedPositionRoute>
          </ProtectedRoute>
        }
      >
        <Route path="profile" element={<ProfilePage />} />
      </Route>

      <Route
        path="/counter"
        element={
          <ProtectedRoute role="STAFF">
            <ProtectedPositionRoute position="COUNTER">
              <StaffLayout /> {/* hoặc CounterLayout nếu có */}
            </ProtectedPositionRoute>
          </ProtectedRoute>
        }
      >
        <Route path="profile" element={<ProfilePage />} />
      </Route>


      {/* NO ACCESS */}
      <Route path="/unauthorized" element={<h2>Unauthorized</h2>} />
    </Routes>
  );
};

export default AppRoutes;
