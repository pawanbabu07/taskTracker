import axios from "axios";

const API = import.meta.env.VITE_API_URL;

// Get all tasks
export const getTasks = () => axios.get(`${API}/tasks`);

// Create task
export const createTask = (data) => axios.post(`${API}/tasks`, data);

// Update task
export const updateTask = (id, data) => {
  return axios.put(`${API}/tasks/${id}`, data);
};

// Delete task
export const deleteTask = (id) =>
  axios.delete(`${API}/tasks/${id}`);