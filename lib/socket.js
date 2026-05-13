import { io } from "socket.io-client";

const SOCKET_BASE_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://localhost:5000";

export function createSocket(options = {}) {
  return io(SOCKET_BASE_URL, {
    transports: ["websocket"],
    ...options,
  });
}
