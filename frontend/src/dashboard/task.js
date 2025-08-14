import { create } from "zustand";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:5000",
});


export const addTaskNow = create((set) => ({
  task: [],

  setTask: (task) => set({ task }),

  createTask: async (payload) => {
    try {
      const res = await api.post("/api/Task/create", payload, {
        headers: { "Content-Type": "application/json" },
      });

      if (!res.data?.success) {
        return { success: false, message: res.data?.message || "Server error" };
      }

      set((state) => ({ task: [res.data.data, ...state.task] }));
      return { success: true, message: res.data.message || "Task created" };
    } catch (err) {
      console.error("createTask error:", err);
      return { success: false, message: "Failed to create task" };
    }
  },

  fetchTask: async () => {
    try {
      const res = await api.get("/api/Task");
      const list = Array.isArray(res.data?.data) ? res.data.data : [];
      set({ task: list });
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  },

  deleteTask: async (pid) => {
    try {
      const res = await api.delete(`/api/Task/${pid}`);
      if (!res.data?.success) {
        return { success: false, message: res.data?.message || "Delete failed" };
      }
      set((state) => ({ task: state.task.filter((t) => t._id !== pid) }));
      return { success: true, message: res.data?.message || "Task deleted" };
    } catch (err) {
      console.error("deleteTask error:", err);
      return { success: false, message: "Failed to delete task" };
    }
  },
}));
