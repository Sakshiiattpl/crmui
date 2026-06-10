import { api } from "@/lib/axios";

export const getLeads = async () => {
  const res = await api.get("/leads");
  return res.data;
};

export const createLead = async (data: any) => {
  const res = await api.post("/leads", data);
  return res.data;
};