import axios from "axios";

const API_BASE = "http://localhost:8080/api/public";
const API_ADMIN = "http://localhost:8080/api/admin";

// LẤY MENU ITEMS (CÓ FILTER + PHÂN TRANG)
export const fetchMenuItems = async (filters = {}) => {
  try {
    const params = {};

    if (filters.keyword?.trim()) params.keyword = filters.keyword.trim();
    if (filters.categoryId) params.categoryId = filters.categoryId;

    if (filters.minPrice !== "") params.minPrice = filters.minPrice;
    if (filters.maxPrice !== "") params.maxPrice = filters.maxPrice;

    params.pageNumber = filters.pageNumber ?? 0;
    params.pageSize = filters.pageSize ?? 10;
    params.sortBy = filters.sortBy ?? "id";
    params.order = filters.order ?? "asc";

    const res = await axios.get(`${API_BASE}/menuItems`, { params });
    return res.data;
  } catch (err) {
    console.error("Fetch menu items error:", err);
    return { content: [], totalPage: 0, totalElement: 0 };
  }
};

// LẤY CATEGORY THEO ID
export const fetchCategoryById = async (id) => {
  try {
    if (!id) return null;
    const res = await axios.get(`${API_BASE}/categories/${id}`);
    return res.data;
  } catch {
    return null;
  }
};
//XOÁ MENUITRE
export const fetchDeleteMenuItem = async (id) => {
  try {
    if (!id) return null;

    const res = await axios.delete(`${API_ADMIN}/menus/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    return res.data;
  } catch (err) {
    console.error("Delete menu item error:", err);
    throw err;
  }
};

// LẤY TẤT CẢ CATEGORY
export const fetchCategories = async () => {
  try {
    const res = await axios.get(`${API_BASE}/categories`);
    return res.data.content || [];
  } catch (err) {
    console.error("Fetch categories error:", err);
    return [];
  }
};

// UPDATE MENU ITEM (MULTIPART)
export const updateMenuItem = async (menuId, dto, files = []) => {
  try {
    const formData = new FormData();

    // dto (JSON → String)
    formData.append(
      "dto",
      new Blob([JSON.stringify(dto)], { type: "application/json" })
    );

    // files
    if (files && files.length > 0) {
      files.forEach((file) => formData.append("files", file));
    }

    const res = await axios.put(`${API_ADMIN}/menus/${menuId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    return res.data;
  } catch (err) {
    console.error("Update menu item error:", err);
    throw err;
  }
};
export const importMenuExcel = (excelFile, imageFiles) => {
  const formData = new FormData();

  formData.append("file", excelFile);

  if (imageFiles && imageFiles.length > 0) {
    imageFiles.forEach((img) => {
      formData.append("images", img);
    });
  }

  return axios.post(`${API_ADMIN}/excel/menuItem`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};
