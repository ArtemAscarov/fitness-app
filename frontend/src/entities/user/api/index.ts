import { API } from "@/shared/lib/axios";
import { LoginResult } from "@/shared/types/type";
import { User } from "../types";

export const loginFn = async (body: {
  email: string;
  password: string;
  remember: boolean;
}) => {
  const { data } = await API.post<LoginResult>("/login", body);

  return data;
};

export const registerFn = async (body: {
  email: string;
  password: string;
  remember: boolean;
}) => {
  const { data } = await API.post<LoginResult>("/register", body);

  return data;
};

export const getMeFn = async () => {
  const { data } = await API.get<User>("/users/me");

  return data;
};

