// src/service/BookingService.js
import axiosClient from "./axiosClient";

  export const createBooking = async (bookingData) => {
    const res = await axiosClient.post(
      "/shared/bookings",
      bookingData
    );
    return res.data;
  };

export const getBookingsByPhone = async (phone) => {
  const res = await axiosClient.get(
    "/public/bookings/lookup",
    { params: { phone } }
  );
  return res.data;
};

// ✅ ĐÚNG
export const cancelBooking = async (bookingId, reason) => {
  const res = await axiosClient.post(
    `/shared/bookings/${bookingId}/cancel`,
    { reason }
  );
  return res.data;
};


export const getAllBookings = async (params = {}) => {
  const res = await axiosClient.get(
    "/employee/staff/bookings",
    { params }
  );
  return res.data;
};
//lấy bàng theo status

// duyệt bàn
export const approveBooking = (bookingId) =>
  axiosClient.post(`/employee/staff/bookings/${bookingId}/confirm`);

// hủy bàn (admin/manager)
export const cancelBookingByAdmin = (bookingId, reason) =>
  axiosClient.post(
    `/shared/bookings/${bookingId}/cancel`,
    null,
    { params: { reason } }
  );

//lấy danh sách
export const getBookingStatuses = async () => {
  const res = await axiosClient.get("/employee/staff/status");
  return res.data; // [{ status: "CANCELLED" }, ...]
};
export const getBookingsByStatus = async (status) => {
  const res = await axiosClient.get(
    `/employee/staff/bookings/status/${status}`
  );
  return res.data;
};
//lấy danh sách order theo bàn
// src/service/BookingService.js

export const getBookingsByTable = async (tableName) => {
  const res = await axiosClient.get(
    `/employee/staff/bookings/table/${encodeURIComponent(tableName)}`
  );
  return res.data;
};

//lấy danh chi tiết một bookings table
export const getBookingsByDetailTable = async (bookingId) => {
  const res = await axiosClient.get(
    `/employee/staff/bookings/${encodeURIComponent(bookingId)}`
  );
  return res.data;
};

//xác nhận khách hàng đến 
export const checkIn = async (bookingId) => {
  const res = await axiosClient.post(
    `/employee/staff/bookings/${bookingId}/check-in`
  );
  return res.data;
};

//hoàn thành
export const completeBooking = async (bookingId) => {
  const res = await axiosClient.post(
    `/employee/staff/bookings/${bookingId}/complete`
  );
  return res.data;
};

