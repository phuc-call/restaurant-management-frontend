import axiosClient from "./axiosClient";

// ORDER CHƯA NHẬN (WAITING)
export const getWaitingOrders = () =>
  axiosClient.get("/employee/staff/orders/waiting");

// ORDER ĐÃ NHẬN (PENDING)
export const getProcessingOrders = () =>
  axiosClient.get("/employee/staff/orders/group-by-kitchen");

// BẾP NHẬN ORDER
export const takeOrder = (orderId) =>
  axiosClient.put(`/employee/staff/orders/${orderId}/take`);

// BẾP HOÀN THÀNH
export const finishOrder = (orderId) =>
  axiosClient.put(`/employee/staff/orders/${orderId}/done`);
export const getDoneOrdersOfKitchen = (page = 0, size = 5) =>
  axiosClient.get(
    `/employee/staff/kitchen/orders/done?page=${page}&size=${size}`
  );
export const getKitchenOrderHistory = (page = 0, size = 10) =>
  axiosClient.get(
    `/employee/staff/kitchen/orders/history?page=${page}&size=${size}`
  );

export const exportKitchenHistoryExcel = (from, to, fileName) =>
  axiosClient.get(
    "/employee/staff/kitchen/orders/history/export",
    {
      params: { from, to, fileName },
      responseType: "blob", // ⭐ QUAN TRỌNG
    }
  );

// ORDER ĐANG PENDING (bếp đang xử lý)
export const getPendingOrders = () =>
  axiosClient.get("/employee/staff/orders/pending");
// BẾP HOÀN THÀNH 1 MÓN
export const finishOrderItem = (orderItemId) =>
  axiosClient.put(`/employee/staff/order-items/${orderItemId}/finish`);
// LẤY CHI TIẾT 1 ORDER THEO ID
export const getOrderDetail = (orderId) =>
  axiosClient.get(`/employee/staff/${orderId}`);
// ORDER PENDING CỦA CHÍNH NHÂN VIÊN ĐĂNG NHẬP
export const getMyKitchenOrders = () =>
  axiosClient.get("/employee/staff/kitchen/my-order");