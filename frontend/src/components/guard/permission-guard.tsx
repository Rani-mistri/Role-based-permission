
"use client";

import AccessDenied from "@/src/app/dashboard/access/page";
import { useAuth } from "@/src/context/AuthContext";
import { PermissionGuardProps } from "@/types/auth.types";

export const PermissionGuard = ({
  permission,
  children,
  requireAll = false, 
}: PermissionGuardProps) => {
  const { hasPermission, loading } = useAuth();

  if (loading) return null;

  const isAllowed = Array.isArray(permission)
    ? (requireAll
      ? permission.every(p => hasPermission(p.resource, p.action))
      : permission.some(p => hasPermission(p.resource, p.action)))
    : hasPermission(permission.resource, permission.action);

  if (!isAllowed) {
    return <AccessDenied />;
  }

  return <>{children}</>;
};
