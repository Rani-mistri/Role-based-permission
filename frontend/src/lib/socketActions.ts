
import { getSocket } from "./socket";

export function requestSnapshot(token?: string) {
  const s = getSocket(token);
  if (!s.connected) s.connect();

  return new Promise((resolve) => {
    s.emit("request.snapshot", {}, (ack: any) => resolve(ack));
  });
}

export function emitCustom(event: string, data?: any) {
  const s = getSocket();
  if (!s.connected) s.connect();
  s.emit(event, data);
}