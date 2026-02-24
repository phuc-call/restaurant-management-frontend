import axios from "axios";
import CONFIG from "../config";

// ✅ ĐÚNG KEY TOKEN
const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const fetchTables = ({
  pageNumber = 0,
  pageSize = 6,
  status = null,
} = {}) => {
  const params = {
    pageNumber,
    pageSize,
    sortBy: "tableId",
    order: "asc",
  };

  // chỉ gửi status khi có giá trị
  if (status) {
    params.status = status;
  }

  return axios.get(`${CONFIG.API_BASE_URL}/employee/staff/tables`, {
    params,
    ...authHeader(),
  });
};
export const fetchStaffTables = ({
  pageNumber = 0,
  pageSize = 6,
  sortBy = "tableId",
  order = "asc",
  floor = null,
  status = null,
} = {}) => {
  const params = {
    pageNumber,
    pageSize,
    sortBy,
    order,
  };

  if (floor) {
    params.floor = floor;
  }

  if (status) {
    params.status = status;
  }

  return axios.get(
    `${CONFIG.API_BASE_URL}/employee/staff/tables`,
    {
      params,
      ...authHeader(),
    }
  );
};
export const changeTableToOrdering = (tableId) => {
  return axios.post(
    `${CONFIG.API_BASE_URL}/employee/staff/tables/${tableId}/ordering`,
    null,
    authHeader()
  );
};

export const getStaffTables = (params) => {
  return axios.get(
    `${CONFIG.API_BASE_URL}/employee/staff/tables`,
    {
      params,
      ...authHeader(),
    }
  );
};

export const changeTableForBooking = (bookingId, tableId) => {
  return axios.put(
    `${CONFIG.API_BASE_URL}/employee/staff/${bookingId}/change-table/${tableId}`,
    null,
    authHeader()
  );
};
export const fetchFloorTables = () => {
  return axios.get(`${CONFIG.API_BASE_URL}/public/tables/floors`);
};
export const hideTable = (tableId) => {
  return axios.put(
    `${CONFIG.API_BASE_URL}/admin/${tableId}/hide`,
    null,
    authHeader()
  );
};

export const showTable = (tableId) => {
  return axios.put(
    `${CONFIG.API_BASE_URL}/admin/${tableId}/status/show`,
    null,
    authHeader()
  );
};

export const fetchHiddenTables = ({
  pageNumber = 0,
  pageSize = 6,
} = {}) => {
  const params = {
    pageNumber,
    pageSize,
    sortBy: "tableId",
    order: "asc",
  };

  return axios.get(
    `${CONFIG.API_BASE_URL}/admin/tables/hide`,
    {
      params,
      ...authHeader(),
    }
  );

};

export const deleteTable = (tableId) => {
  return axios.delete(
    `${CONFIG.API_BASE_URL}/admin/tables/${tableId}/delete`,
    authHeader()
  );
};

export const updateEmployee = (userId, dto, file) => {
  const formData = new FormData();

  // QUAN TRỌNG: dto phải stringify
  formData.append(
    "dto",
    new Blob([JSON.stringify(dto)], { type: "application/json" })
  );

  if (file) {
    formData.append("file", file);
  }

  return axios.put(
    `${CONFIG.API_BASE_URL}/admin/employees/${userId}`,
    formData,
    {
      ...authHeader(),
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
};
