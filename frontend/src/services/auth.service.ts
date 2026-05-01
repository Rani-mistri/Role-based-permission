// api/auth.service.ts
import apiClient from "./axios-instance";
import { AuthResponse, LoginPayload, } from "@/types/auth.types";
import { API_ENDPOINTS } from "../constants/auth.contstant";

export const loginUser = (payload: LoginPayload): Promise<AuthResponse> =>
  apiClient.post(API_ENDPOINTS.LOGIN, payload);


export const getCurrentUser = (token?: string): Promise<AuthResponse> =>
  apiClient.get(API_ENDPOINTS.ME, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

// export const getCurrentUser = (token?: string) => {

//   return apiClient.get(`${API_ENDPOINTS.ME}?ts=${Date.now()}`, {
//     headers: token ? { Authorization: `Bearer ${token}` } : {},
//   });
// };
