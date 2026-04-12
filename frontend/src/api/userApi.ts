import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000/api";

export type UserRole = "ADMIN" | "USER";

export type User = {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: UserRole;
  status?: "active" | "inactive";
  createdAt?: string;
  updatedAt?: string;
};

type AuthHeaders = {
  headers: {
    Authorization: string;
  };
};

const withAuth = (token: string): AuthHeaders => ({
  headers: { Authorization: `Bearer ${token}` },
});

export type CreateUserPayload = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

export type UpdateUserPayload = {
  name?: string;
  email?: string;
  password?: string;
  role?: UserRole;
  status?: "active" | "inactive";
};

export const getUsers = async (token = ""): Promise<User[]> => {
  const response = await axios.get<User[]>(`${API_URL}/usuarios`, withAuth(token));
  return response.data;
};

export const getUserById = async (id: string, token = ""): Promise<User> => {
  const response = await axios.get<User>(
    `${API_URL}/usuarios/${id}`,
    withAuth(token),
  );
  return response.data;
};

export const createUser = async (
  payload: CreateUserPayload,
  token = "",
): Promise<User> => {
  const response = await axios.post<User>(
    `${API_URL}/usuarios`,
    payload,
    withAuth(token),
  );
  return response.data;
};

export const updateUser = async (
  id: string,
  payload: UpdateUserPayload,
  token = "",
): Promise<User> => {
  const response = await axios.put<User>(
    `${API_URL}/usuarios/${id}`,
    payload,
    withAuth(token),
  );
  return response.data;
};

export const deleteUser = async (id: string, token = "") => {
  const response = await axios.delete(`${API_URL}/usuarios/${id}`, withAuth(token));
  return response.data;
};