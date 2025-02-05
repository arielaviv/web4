import api from "./axios";
import type { Comment } from "../types";

export const getCommentsByPost = (postId: string) =>
  api.get<Comment[]>("/comment", { params: { postId } });

export const createComment = (postId: string, content: string) =>
  api.post<Comment>("/comment", { postId, content });

export const updateComment = (id: string, content: string) =>
  api.put<Comment>(`/comment/${id}`, { content });

export const deleteComment = (id: string) =>
  api.delete(`/comment/${id}`);
