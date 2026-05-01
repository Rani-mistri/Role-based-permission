
"use client";
import { useAuth } from "@/src/context/AuthContext";
import { PermissionWrapperProps } from "@/types/auth.types";


export const PermissionWrapper = ({ children, permission }: PermissionWrapperProps) => {
  const { hasPermission, loading } = useAuth();

  if (loading) return null;

  if (!permission) return <>{children}</>;

  const isAllowed = hasPermission(permission.resource, permission.action);

  if (!isAllowed) {
    return null; 
  }
  return <>{children}</>;
};

