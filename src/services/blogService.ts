import { axiosClient } from "@/utils/axiosClient";

export const blogService = {
  getPosts: async () => {
    const response = await axiosClient.get("/posts");
    return response.data;
  },
  getPostById: async (id: string) => {
    const response = await axiosClient.get(`/posts/${id}`);
    return response.data;
  },
  createPost: async (data: any) => {
    const response = await axiosClient.post("/posts", data);
    return response.data;
  },
  updatePost: async (id: string, data: any) => {
    const response = await axiosClient.put(`/posts/${id}`, data);
    return response.data;
  },
  deletePost: async (id: string) => {
    const response = await axiosClient.delete(`/posts/${id}`);
    return response.data;
  }
};