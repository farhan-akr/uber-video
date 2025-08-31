// Check if using Vite or Create React App
const isVite = import.meta?.env !== undefined;

const API_BASE_URL = isVite
  ? import.meta.env.VITE_BASE_URL || "http://localhost:4000/api"
  : process.env.REACT_APP_BASE_URL || "http://localhost:4000/api";

const SOCKET_URL = isVite
  ? import.meta.env.VITE_SOCKET_URL || "http://localhost:4000"
  : process.env.REACT_APP_SOCKET_URL || "http://localhost:4000";

export { API_BASE_URL, SOCKET_URL };
