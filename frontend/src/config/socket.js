import io from "socket.io-client";
import { SOCKET_URL } from "./api";

let socket = null;

export const initializeSocket = (token) => {
  if (!SOCKET_URL || SOCKET_URL === "undefined") {
    console.error(
      "Socket URL is not defined. Please check your environment variables."
    );
    return null;
  }

  if (!socket) {
    socket = io(SOCKET_URL, {
      auth: {
        token: token,
      },
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error.message);
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", reason);
    });
  }

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
