import { PermissionCheck } from "@/types/auth.types";


export const PERMISSIONS = {
  BLOG_VIEW: { resource: "blogs", action: "view" },
  BLOG_CREATE: { resource: "blogs", action: "create" },
  BLOG_EDIT: { resource: "blogs", action: "update" },
  BLOG_DELETE: { resource: "blogs", action: "delete" },

  ANALYTICS_VIEW: { resource: "analytics", action: "view" },

  INQUIRY_VIEW: { resource: "inquiries", action: "view" },
  INQUIRY_RESPOND: { resource: "inquiries", action: "respond" },
};

/* -----------------------------
   Helper functions
--------------------------------*/

// Used for simple "view" permission
export const canView = (resource: string): PermissionCheck => ({
  resource,
  action: "view",
});

// Used for any specific permission
export const checkPermission = (
  resource: string,
  action: string
): PermissionCheck => ({
  resource,
  action,
});



