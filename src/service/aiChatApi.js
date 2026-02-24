import axiosClient from "./axiosClient";


export const getChatSessions = () => {
  return axiosClient.get("/admin/chat/sessions");
};

export const getChatSessionDetail = (sessionId) => {
  return axiosClient.get(`/admin/chat/sessions/${sessionId}`);
};


export const askScheduleAI = (sessionId, data) => {
  return axiosClient.post(
    "/admin/ask/schedule",
    data,
    {
      headers: {
        "X-Session-Id": sessionId
      }
    }
  );
};




