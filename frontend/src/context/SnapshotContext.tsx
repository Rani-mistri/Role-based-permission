
'use client';

import React, { createContext, useContext, useState, ReactNode } from "react";
import type { SnapshotPayload } from "../lib/socket";

type SnapshotContextValue = {
  snapshot: SnapshotPayload | null;
setSnapshot: React.Dispatch<React.SetStateAction<SnapshotPayload | null>>;

};

const SnapshotContext = createContext<SnapshotContextValue | undefined>(undefined);

export function SnapshotProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<SnapshotPayload | null>(null);
  return <SnapshotContext.Provider value={{ snapshot, setSnapshot }}>{children}</SnapshotContext.Provider>;
}

export function useSnapshotContext() {
  const ctx = useContext(SnapshotContext);
  if (!ctx) throw new Error("useSnapshotContext must be used within SnapshotProvider");
  return ctx;
}