import axiosClient from "./axiosClient";


export const createEmployee = async (data) => {
  const res = await axiosClient.post(
    "/admin/employees",
    data,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return res.data;
};


export const getEmployees = async ({
  pageNumber = 0,
  pageSize = 10,
  sortBy = "id",
  order = "asc",
  roleName,
}) => {
  const res = await axiosClient.get("/admin/employees", {
    params: {
      pageNumber,
      pageSize,
      sortBy,
      order,
       ...(roleName && { roleName }),
    },
  });
  return res.data;
};

export const getEmployeeDetail = (userId) => {
  return axiosClient.get(`/admin/employees/${userId}`);
};




// ===== SHIFT MANAGEMENT APIs =====

// Phân ca đơn lẻ
export const assignShift = async (data) => {
  const res = await axiosClient.post("/admin/assign", data);
  return res.data;
};

// Phân ca theo tuần
export const assignWeeklyShifts = async (staffId, weekStart, shifts) => {
  const res = await axiosClient.post("/admin/assign-week", shifts, {
    params: {
      staffId,
      weekStart,
    },
  });
  return res.data;
};

// Phân ca hàng loạt
export const assignBulkShift = async (data) => {
  const res = await axiosClient.post("/admin/work-shifts/assign-bulk", data);
  return res.data;
};

// Phân ca nhóm
export const createShiftGroup = async (data) => {
  const res = await axiosClient.post("/admin/work-shifts/assign-bulk/group", data);
  return res.data;
};

// Cập nhật ca làm
export const updateShift = async (workShiftId, newShiftType) => {
  const res = await axiosClient.put(`/admin/${workShiftId}/update`, null, {
    params: {
      newShiftType,
    },
  });
  return res.data;
};

// Hủy ca làm
export const deactivateShift = async (workShiftId) => {
  const res = await axiosClient.put(`/admin/${workShiftId}/deactivate`);
  return res.data;
};


export const getEmployeesByScheduleStatus = async ({
  from,
  to,
  hasSchedule,
  pageNumber = 0,
  pageSize = 10,
  sortOrder = "asc",
  userName,
}) => {
  const res = await axiosClient.get("/admin/schedule-status", {
    params: {
      from,
      to,
      hasSchedule,
      pageNumber,
      pageSize,
      sortOrder,
      ...(userName && { userName }),
    },
  });

  return res.data;
};
// ===== UPDATE EMPLOYEE =====
export const updateEmployee = async (userId, dto, file) => {
  const formData = new FormData();

  formData.append(
    "dto",
    new Blob([JSON.stringify(dto)], {
      type: "application/json",
    })
  );

  if (file) {
    formData.append("file", file);
  }

  const res = await axiosClient.put(
    `/admin/employees/${userId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
};

export const updateUserStatus = async (userId, status) => {
  const res = await axiosClient.put(
    `/admin/users/${userId}/status`,
    { status },
    {
      responseType: "text", // backend trả text
    }
  );
  return res.data;
};
