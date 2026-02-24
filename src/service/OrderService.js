// service/OrderService.js
import axiosClient from "./axiosClient";

export const printOrderBill = async (orderId) => {
  const res = await axiosClient.get(
    `/employee/staff/orders/${orderId}/bill`,
    { responseType: "blob" }
  );

  const blob = new Blob([res.data], { type: "application/pdf" });
  const url = window.URL.createObjectURL(blob);

  // ✅ MỞ PDF TRÊN TAB MỚI (GIỐNG HÓA ĐƠN TẠM)
  window.open(url, "_blank");

  // có thể revoke sau vài giây cho an toàn bộ nhớ
  setTimeout(() => {
    window.URL.revokeObjectURL(url);
  }, 3000);
};



export const payMergedCarts = async (payload) => {
  return axiosClient.post(
    "/employee/staff/orders/pay-merged-carts",
    payload
  );
};
