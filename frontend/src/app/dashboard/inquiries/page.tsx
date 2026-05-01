"use client";

import { PERMISSIONS } from "@/src/constants/permissions";
import { PermissionGuard } from "@/src/components/guard/permission-guard";


export default function InquiriesPage() {
  return (
      <PermissionGuard
        permission={PERMISSIONS.INQUIRY_VIEW}
      >
        <div className="p-8">
          <h1 className="text-2xl font-bold mb-6">Customer Inquiries</h1>

          <div className="bg-white shadow rounded-lg p-6">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Customer</th>
                  <th className="text-left py-2">Message</th>
                  <th className="text-left py-2">Status</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="py-2">John Doe</td>
                  <td className="py-2">Need product information</td>
                  <td className="py-2 text-yellow-600">Pending</td>
                </tr>

                <tr>
                  <td className="py-2">Sarah</td>
                  <td className="py-2">Pricing details</td>
                  <td className="py-2 text-green-600">Resolved</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </PermissionGuard>
  );
}