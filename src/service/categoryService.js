import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/public/categories";

/**
 * Lấy danh sách category có phân trang
 */
export const getCategories = async ({
  pageNumber = 0,
  pageSize = 10,
  sortBy = "categoryId",
  order = "desc",
} = {}) => {
  const response = await axios.get(API_BASE_URL, {
    params: {
      pageNumber,
      pageSize,
      sortBy,
      order,
    },
  });

  return response.data; // trả về object có content, pageNumber, pageSize...
};
