const isDev = import.meta.env.DEV;

export const ApiURL = "http://localhost:3001";

// export const ApiURL = isDev
//   ? "http://localhost:3001/api"
//   : import.meta.env.BASE_URL; // "VITE_API_URL"
