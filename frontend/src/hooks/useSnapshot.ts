'use client';

import { useSnapshotContext } from "../context/SnapshotContext";

export function useSnapshot() {
  const { snapshot, setSnapshot } = useSnapshotContext();
  return {
    snapshot,
    setSnapshot,
    resources: snapshot?.resources ?? [],
    roles: snapshot?.roles ?? [],
    users: snapshot?.users ?? [],
    viewer: snapshot?.viewer ?? null,
  };
}