import api from "./api";

export const listProjectsData = async () => {
  const { data } = await api.get(`projects`);
  return data;
};
export const listProjectsDetail = async (id) => {
  const { data } = await api.get(`projects/${id}`);
  return data;
};
export const deleteProjects = async (id) => {
  const data = await api.delete(`projects/${id}`);
  return data;
};
export const addProjects = async (body) => {
  const data = await api.post(`projects`, body);
  return data;
};
export const updateProjects = async (id, body) => {
  await api.patch(`projects/${id}`, body);
};
