
"use client";

import Link from "next/link";
import { useAuth } from "@/src/context/AuthContext";
import { SidebarItemProps } from "@/types/auth.types";


export const SidebarItem = ({ 
  icon, 
  label, 
  href, 
  active = false, 
  badge,
  resource,
  action = "read" 
}: SidebarItemProps) => {

  
  const { hasPermission } = useAuth();
  const isVisible = resource ? hasPermission(resource, action) : true;

  if (!isVisible) return null;

  return (
    <Link 
      href={href}
      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all cursor-pointer
        ${active
          ? 'bg-blue-50 text-blue-600 shadow-sm'
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }`}
    >
      <div className="flex items-center gap-3">
        <span className={active ? 'text-blue-600' : 'text-slate-400'}>
          {icon}
        </span>
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge && (
        <span className="bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </Link>
  );
};
