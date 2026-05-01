"use client";

import { PERMISSIONS } from "@/src/constants/permissions";
import { PermissionGuard } from "@/src/components/guard/permission-guard";


export default function BlogsPage() {
  return (

      <PermissionGuard
        permission={PERMISSIONS.BLOG_VIEW}
      >
        <div className="p-8">
          <h1 className="text-2xl font-bold mb-6">Blogs</h1>

          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="font-semibold text-lg">How to grow your business</h2>
              <p className="text-slate-500 mt-2">
                Marketing tips to grow faster.
              </p>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="font-semibold text-lg">Digital marketing trends</h2>
              <p className="text-slate-500 mt-2">
                Latest trends in digital marketing.
              </p>
            </div>
          </div>
        </div>
      </PermissionGuard>

  );
}