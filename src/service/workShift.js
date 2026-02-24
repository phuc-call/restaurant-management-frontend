import axiosClient from "./axiosClient";

export const getMySchedule = (from, to) => {
  return axiosClient.get("/employee/staff/my-schedule", {
    params: { from, to }
  });
};