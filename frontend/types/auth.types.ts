
export interface User {
  _id: string;
  name: string;
  email: string;
  roleIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;  
    userId: string;
    permissions: Permission[];
  };
}

 export interface Permission {
  resource: string;
  actions: string[];
}

export interface LoginPayload {
  email: string;
  password: string;
}

  export interface AuthContextType {
  user: any;
  permissions: Permission[]; 
  loading: boolean;
  login: (email: string, password: string) => Promise<any>;
  logout: () => void;
  hasPermission: (resource: string, action: string) => boolean;
 fetchProfile: () => Promise<void>;
}

export interface PermissionCheck {
  resource: string;
  action: string;
}

export interface PermissionGuardProps {
  permission: PermissionCheck | PermissionCheck[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
  requireAll?: boolean;
}

export interface PermissionWrapperProps {
  children: React.ReactNode;
  permission?: { resource: string; action: string };
}
export interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  active?: boolean;
  badge?: string | number;
  resource?: string; 
  action?: string;   
}





