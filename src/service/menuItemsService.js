import axios from "axios";

const API_BASE = "http://localhost:8080/api/public";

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
