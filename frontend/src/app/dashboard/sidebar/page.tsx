"use client";
import { useRouter, usePathname } from "next/navigation";
import { LayoutDashboard, FileText, MessageSquare, BarChart3, Settings, LogOut } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useAuth } from "@/src/context/AuthContext";
import { ROUTES } from "@/src/constants/auth.contstant";
import { canView } from "@/src/constants/permissions";
import { toast } from "sonner";
import { SidebarItem } from "../sidebariteams/page";
import { PermissionWrapper } from "@/src/components/guard/permissionWrapper";


export const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout,permissions } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Logout successful.");
    router.push(ROUTES.LOGIN);
  };

  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col sticky top-0 h-screen">
      <div className="p-6">
        <div className="flex items-center gap-2 px-2">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <LayoutDashboard size={20} className="text-white" />
          </div>
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-indigo-600">
            AdminPanel
          </h2>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        <SidebarItem
          icon={<LayoutDashboard size={18} />}
          label="Overview"
          href="/dashboard"
          active={pathname === "/dashboard"}
        />

        <PermissionWrapper permission={canView("blogs")}>
          <SidebarItem
            icon={<FileText size={18} />}
            label="Blog Posts"
            badge="12"
            href="/dashboard/blogs"
            active={pathname === "/dashboard/blogs"}
          />
        </PermissionWrapper>

        <PermissionWrapper permission={canView("inquiries")}>
          <SidebarItem
            icon={<MessageSquare size={18} />}
            label="Inquiries"
            badge="5"
            href="/dashboard/inquiries"
            active={pathname === "/dashboard/inquiries"}
          />
        </PermissionWrapper>

        <PermissionWrapper permission={canView("analytics")}>
          <SidebarItem
            icon={<BarChart3 size={18} />}
            label="Analytics"
            href="/dashboard/analytics"
            active={pathname === "/dashboard/analytics"}
          />
        </PermissionWrapper>

        <SidebarItem 
            icon={<Settings size={18} />} 
            label="Settings" 
            href="/dashboard/settings"
            active={pathname === "/dashboard/settings"}
        />
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-3 mb-4 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs uppercase">
            {user?.name?.[0] || "U"}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold truncate">{user?.name}</p>
            <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start text-slate-500 hover:text-red-600 hover:bg-red-50"
        >
          <LogOut className="mr-3" size={18} />
          Logout
        </Button>
      </div>
    </aside>
  );
};

