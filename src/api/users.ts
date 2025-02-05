import api from "./axios";
import type { User } from "../types";

export const getUserById = (id: string) =>
  api.get<User>(`/user/${id}`);

export const updateUser = (id: string, data: { username?: string; email?: string }) =>
  api.put<User>(`/user/${id}`, data);
