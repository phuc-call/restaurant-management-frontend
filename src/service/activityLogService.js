import axiosClient from "./axiosClient";

const API_BASE = "http://localhost:8080/api"; 
// đổi theo config của bạn nếu có CONFIG.API_BASE_URL

export const getBookingStatusSummary = async () => {
  const res = await axiosClient.get(
    `${API_BASE}/admin/bookings/summary/status`
  );
  return res.data;
};

export const getActivityLogs = async (params) => {
  const res = await axiosClient.get("/admin/activity", {
    params,
  });
  return res.data;
};

export const getActivityLogDetail = async (logId) => {
  const res = await axiosClient.get(`/admin/activity/${logId}`);
  return res.data;
};

export const deleteActivityLog = async (logId) => {
  await axiosClient.delete(`/admin/activity/${logId}`);
};

export const deleteLogsBefore = async (beforeDate) => {
  const res = await axiosClient.delete("/admin/activity/delete-before", {
    params: { beforeDate },
  });
  return res.data;
};

export const deleteLogsByEntity = async (entityType, entityId) => {
  const res = await axiosClient.delete("/admin/activity/delete-by-entity", {
    params: { entityType, entityId },
  });
  return res.data;
};


export const getMyActivityLogs = async ({
  page = 0,
  size = 10,
  entityType,
  keyword,
}) => {
  const res = await axiosClient.get(
    "/employee/staff/my-activity/log",
    {
      params: {
        page,
        size,
        entityType,
        keyword,
      },
    }
  );
  return res.data;
};

export const exportMyActivityLog = async (params) => {
  const res = await axiosClient.get(
    "/employee/staff/my-activity/log/export",
    {
      params,
      responseType: "blob", // BẮT BUỘC
    }
  );
  return res;
};