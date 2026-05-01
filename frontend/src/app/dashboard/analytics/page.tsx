"use client";
import { PERMISSIONS } from "@/src/constants/permissions";
import { PermissionGuard } from "@/src/components/guard/permission-guard";


export default function AnalyticsPage() {
  return (
      <PermissionGuard
        permission={PERMISSIONS.ANALYTICS_VIEW}
      >
        <div className="p-8">
          <h1 className="text-2xl font-bold mb-6">Analytics</h1>

          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-slate-500">Total Visitors</h2>
              <p className="text-3xl font-bold mt-2">12,450</p>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-slate-500">Total Blogs</h2>
              <p className="text-3xl font-bold mt-2">85</p>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-slate-500">Inquiries</h2>
              <p className="text-3xl font-bold mt-2">320</p>
            </div>
          </div>
        </div>
      </PermissionGuard>
  );
}