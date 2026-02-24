import axiosClient from "./axiosClient";

const API = "http://localhost:8080/api";

export const payByVnpay = async (tableId, token) => {
  const res = await axiosClient.post(
    `${API}/cart/${tableId}/vnpay`,
    null,
    { params: { token } }
  );
  return res.data; // { payUrl }
};

export const requestCashPayment = (tableId) => {
  return axiosClient.post(`${API}/public/payment/${tableId}`);
};

export const getCashierPayments = (params = {}) => {  
  return axiosClient.get(`${API}/employee/staff/payments`, { params });
};

export const getPaymentDetail = (paymentId) => {
  return axiosClient.get(`/employee/staff/payments/${paymentId}`);
};

export const payCash = (cartId, cashReceived) => {
  return axiosClient.post(
    `/employee/staff/${cartId}/pay-cash`,
    null,
    { params: { cashReceived } }
  ).then(res => res.data);
}; 
export const hidePayment = (cartId, reason) => {
  return axiosClient.put(
    `/employee/staff/payments/${cartId}/cancel`,
    null,
    { params: { reason } }
  );
};

// GỬI YÊU CẦU READY_TO_PAY THEO cartId

export const requestReadyToPay = (cartId) => {
  return axiosClient.put(
    `/public/payment/${cartId}/request`
  );
};

export const payCashByCart = (cartId, cashReceived) => {
  return axiosClient.post(
    `/employee/staff/cart/${cartId}/pay-cash`,
    null,
    { params: { cashReceived } }
  ).then(res => res.data);
};



export const noteCart = (cartId, note) => {
  return axiosClient.put(
    `/employee/staff/carts/${cartId}/note`,
    null,
    {
      params: { note }
    }
  );
};

export const sendCartToKitchen = (cartId) => {
  return axiosClient.put(
    `/employee/staff/payments/${cartId}/in-progress`
  );
};



