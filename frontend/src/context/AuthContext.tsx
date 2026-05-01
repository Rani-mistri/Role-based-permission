
"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";

import { saveToken, clearTokens, getAccessToken } from "../lib/auth";
import { authReducer, initialState } from "../reducers/authReducer";
import { AuthContextType, LoginPayload } from "@/types/auth.types";
import { useRouter } from 'next/navigation';
import { getCurrentUser, loginUser } from "../services/auth.service";

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const router = useRouter();
  const { user, permissions, loading } = state;

  const fetchProfile = useCallback(async () => {
    try {
      const { data } = await getCurrentUser();

      dispatch({ type: "SET_USER", payload: data.user });
      dispatch({ type: "SET_PERMISSIONS", payload: data.permissions || [] });
    } catch {
      logout();
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }, []);
  const login = async (email: string, password: string) => {
    try {
      const payload: LoginPayload = { email, password };
      const { data } = await loginUser(payload);

      saveToken(data.token);

      await fetchProfile();

      return { success: true };

    } catch (err: any) {
      return {
        success: false,
        error: err.response?.data?.message || "Login failed",
      };
    }
  };

  const logout = useCallback(() => {
    clearTokens();
    router.push('/login');
    dispatch({ type: "LOGOUT" });
  
  }, []);

  const hasPermission = useCallback(
    (resource: string, action: string) => {
      const act = action.toLowerCase();

      const global = permissions.find((p) => p.resource === "*");

      if (global && (global.actions.includes("*") || global.actions.includes(act))) {
        return true;
      }

      const resPerm = permissions.find((p) => p.resource === resource);

      return !!(
        resPerm &&
        (resPerm.actions.includes("*") || resPerm.actions.includes(act))
      );
    },
    [permissions]
  );

  useEffect(() => {
    if (getAccessToken()) fetchProfile();
    else dispatch({ type: "SET_LOADING", payload: false });
  }, [fetchProfile]);

  return (
    <AuthContext.Provider
      value={{ user, permissions, loading, login, logout, hasPermission,fetchProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
