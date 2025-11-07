import api from "./api";

export const listTasksData = async () => {
  const { data } = await api.get(`tasks`);
  return data;
};
export const listTasksDetail = async (id) => {
  const { data } = await api.get(`tasks/${id}`);
  return data;
};
export const deleteTasks = async (id) => {
  const data = await api.delete(`tasks/${id}`);
  return data;
};
export const addTasks = async (body) => {
  const data = await api.post(`tasks`, body);
  return data;
};
export const updateTasks = async (id, body) => {
  await api.put(`tasks/${id}`, body);
};
export const getTasksByProject = async (projectId) => {
  const data = await api.get(`/tasks?projectId=${projectId}`);
  return data
};
