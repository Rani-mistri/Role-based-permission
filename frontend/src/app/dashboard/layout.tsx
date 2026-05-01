import Header from "@/src/components/common/header";
import { Sidebar } from "./sidebar/page";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      
   {/* {Sidebar-left side} */}
      <Sidebar />

      {/* Right Sidet */}
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="max-w-12xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

