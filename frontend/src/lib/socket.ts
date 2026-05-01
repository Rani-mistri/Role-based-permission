

// "use client";

// import { io, Socket } from "socket.io-client";
// const URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";


// let socketInstance: Socket | null = null;

// export const getSocket = (userId?: string) => {
//   if (!socketInstance) {
//     socketInstance = io(URL, {
//       path: "/ws",
//       autoConnect: false,
//       reconnection: true,
//       query: userId ? { userId } : {},
//     });
//   } else if (userId) {
//     socketInstance.io.opts.query = { userId };
//   }
//   return socketInstance;
// };
// export const socket = getSocket();



import { io, Socket } from "socket.io-client";
import type { ManagerOptions, SocketOptions } from "socket.io-client";

export type Resource = { id: string; name: string; actions: string[] };
export type Role = { _id: string; name: string; description?: string; permissions?: any[] };
export type UserSummary = { _id: string; name: string; email?: string; roleIds?: string[] };

export type SnapshotPayload = {
  resources: Resource[];
  roles: Role[];
  users: UserSummary[];
  viewer?: { user: { id: string; name: string }; permissions: any[]; roles: Role[] };
};

const URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
let socketInstance: Socket | null = null;

/**
 * Return a singleton Socket.IO client.
 * Pass an optional token which is attached via `auth`.
 */
export function getSocket(token?: string) {
  if (!socketInstance) {
    // 1. Get the viewer ID from localStorage
    const viewerId = typeof window !== "undefined" ? localStorage.getItem("viewer_id") : null;

    const opts: Partial<ManagerOptions & SocketOptions> = {
      path: "/ws",
      autoConnect: false,
      transports: ["websocket"],
      reconnection: true,
      auth: token ? { token } : undefined,
      query: viewerId ? { userId: viewerId } : undefined, 
    };

    socketInstance = io(URL, opts);
  } else if (token) {
    (socketInstance.io.opts as any).auth = { token };
  }

  return socketInstance;
}
