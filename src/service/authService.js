import axiosClient from "./axiosClient";

export const getMyProfile = async () => {
  const res = await axiosClient.get("/auth/me");
  return res.data;
};
