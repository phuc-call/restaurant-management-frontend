import CONFIG from "../../config";

export const getMenuItems = async ({
  pageNumber,
  pageSize,
  keyword,
  categoryId,
  minPrice,
  maxPrice,
  sortBy,
  order,
}) => {
  const url =
    `${CONFIG.API_BASE_URL}/public/menuItems` +
    `?pageNumber=${pageNumber}` +
    `&pageSize=${pageSize}` +
    `&sortBy=${sortBy}` +
    `&order=${order}` +
    (keyword ? `&keyword=${keyword}` : "") +
    (categoryId ? `&categoryId=${categoryId}` : "") +
    (minPrice ? `&minPrice=${minPrice}` : "") +
    (maxPrice ? `&maxPrice=${maxPrice}` : "");

  const res = await fetch(url);
  return res.json();
};

export const getCategories = async () => {
  const res = await fetch(
    `${CONFIG.API_BASE_URL}/public/categories?pageNumber=0&pageSize=50&sortBy=categoryId&order=asc`
  );
  return res.json();
};

export const getCategoryName = async (id) => {
  const res = await fetch(`${CONFIG.API_BASE_URL}/public/categories/${id}`);
  return res.json();
};
