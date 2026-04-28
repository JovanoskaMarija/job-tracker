import { api } from "../../api/axios";

export const getJobs = async () => {
  const res = await api.get("/jobs");
  return res.data;
};
