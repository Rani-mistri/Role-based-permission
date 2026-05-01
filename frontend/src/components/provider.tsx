
'use client';

import React from "react";
import { SnapshotProvider } from "@/src/context/SnapshotContext";
import SocketProvider from "../providers/SocketProvider";
import { AuthProvider } from "../context/AuthContext";
import { Toaster } from "sonner"

export default function Providers({ children }: { children: React.ReactNode }) {

  const token = typeof window !== "undefined" ? localStorage.getItem("token") ?? undefined : undefined;

  return (
    <AuthProvider>
      <SnapshotProvider>
        <SocketProvider token={token}>
          {children}
          <Toaster/>
        </SocketProvider>
      </SnapshotProvider>
    </AuthProvider>
  );
}