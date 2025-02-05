import api from "./axios";
import type { Post } from "../types";

export const getAllPosts = (sender?: string) => {
  const params = sender ? { sender } : {};
  return api.get<Post[]>("/post", { params });
};

export const getPostById = (id: string) =>
  api.get<Post>(`/post/${id}`);

export const createPost = (title: string, content: string) =>
  api.post<Post>("/post", { title, content });

export const updatePost = (id: string, title: string, content: string) =>
  api.put<Post>(`/post/${id}`, { title, content });

export const deletePost = (id: string) =>
  api.delete(`/post/${id}`);
