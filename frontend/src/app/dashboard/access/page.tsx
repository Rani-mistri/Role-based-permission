"use client";
import { useRouter } from "next/navigation";
import { ShieldX, Home } from "lucide-react";
import { Button } from "@/src/components/ui/button";

export default function AccessDenied() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-6 text-center">
      <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm max-w-sm w-full">
        <div className="bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-red-100">
          <ShieldX className="text-red-600" size={32} />
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">Access Denied</h1>
        <p className="text-slate-500 text-sm mb-8">
          You don't have the required permissions to view this content.
        </p>

        <Button 
          onClick={() => router.push("/dashboard")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2 py-6 rounded-xl transition-all active:scale-95"
        >
          <Home size={18} />
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
