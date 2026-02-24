import axiosClient from "./axiosClient";

const API = "http://localhost:8080/api";

// cart hiện tại
export const getAllCartItem = (cartId) => {
  return axiosClient.get(`${API}/public/carts/${cartId}/items`);
};

// menu
export const getMenuItems = (params) => {
  return axiosClient.get(`${API}/public/menuItems`, { params });
};

// staff thêm món
export const addToCartStaff = (tableId, menuItemId) => {
  return axiosClient.post(
    `/employee/staff/cart/${tableId}`,
    null,
    { params: { menuItemId } }
  );
};

// categories
export const getCategories = (params = {}) => {
  return axiosClient.get(`${API}/public/categories`, { params });
};

// staff giảm số lượng (–1)
export const decreaseCartItem = (cartItemId) => {
  return axiosClient.put(
    `/employee/staff/carts/cartItem/${cartItemId}/update`
  );
};

// staff xóa item
export const deleteCartItemStaff = (cartItemId) => {
  return axiosClient.delete(
    `/employee/staff/carts/items/${cartItemId}`
  );
};
// xuất hóa đơn tạm (PDF)
export const provisionalInvoice = (cartId) => {
  return axiosClient.post(
    `/employee/staff/provInvoice/${cartId}`,
    null,
    {
      responseType: "blob" // ⚠️ BẮT BUỘC cho PDF
    }
  );
};

export const getCartItemNotes = (cartId) => {
  return axiosClient.get(`${API}/public/carts/${cartId}/items/note`);
};

export const updateCartItemNote = (cartItemId, note) => {
  return axiosClient.patch(
    `${API}/public/cart-items/${cartItemId}/note`,
    { note }
  );
};


