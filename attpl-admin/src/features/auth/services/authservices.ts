import { api } from "@/lib/axios";
import {
  LoginRequest,
  LoginResponse,
} from "../types/auth";

export const login = async (
  payload: LoginRequest
): Promise<LoginResponse> => {
  const response = await api.post(
    "/auth/login",
    payload
  );

  return response.data;
};