import axiosClient from "./axiosClient";

const API = "http://localhost:8080/api";

/**
 * OVERVIEW BOOKING của nhân viên
 * GET /api/employee/staff/booking/overview
 */
export const getStaffBookingOverview = () => {
  return axiosClient.get(
    `${API}/employee/staff/booking/overview`
  ).then(res => res.data);
};

/**
 * TỔNG ORDER của nhân viên
 * GET /api/employee/staff/my-orders/count
 */
export const getMyOrdersCount = () => {
  return axiosClient.get(
    `${API}/employee/staff/my-orders/count`
  ).then(res => res.data);
};

/**
 * OVERVIEW BÀN ĐANG ORDERING
 * GET /api/employee/staff/table-ordering/overview
 */
export const getTableOrderingOverview = () => {
  return axiosClient.get(
    `${API}/employee/staff/table-ordering/overview`
  ).then(res => res.data);
};
