// Private owner/admin login URL. Set VITE_ADMIN_PATH in .env to your own secret path.
export const ADMIN_PATH = (import.meta.env.VITE_ADMIN_PATH || "owner-portal").replace(/^\/+/, "");
