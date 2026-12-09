// Shared CORS configuration for Express and Socket.IO.
const DEFAULT_ORIGINS = [
  "https://pulsework-frontend-ceng.vercel.app",
  "http://localhost:5173",
];

const parseOrigins = (value) =>
  (value || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

/**
 * Builds the list of allowed CORS origins from defaults and comma-separated env vars.
 */
export const getAllowedOrigins = (...envValues) => {
  const origins = new Set(DEFAULT_ORIGINS);
  for (const value of envValues) {
    for (const origin of parseOrigins(value)) {
      origins.add(origin);
    }
  }
  return [...origins];
};

/**
 * Returns CORS options with credentials enabled for Express and Socket.IO.
 */
export const createCorsOptions = (...envValues) => ({
  origin: getAllowedOrigins(...envValues),
  credentials: true,
});
