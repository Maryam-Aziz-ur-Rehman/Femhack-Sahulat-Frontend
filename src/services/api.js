const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");
const TOKEN_KEY = "sahulat_token_v1";
export class ApiError extends Error {
  status;
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}
async function request(path, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  let res;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...token ? { Authorization: `Bearer ${token}` } : {},
        ...options.headers || {}
      }
    });
  } catch {
    throw new ApiError("Cannot reach the server. Check your connection and VITE_API_URL.", 0);
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(body.message || "Request failed", res.status);
  return body;
}
const json = (data) => ({ body: JSON.stringify(data) });
const orNull = async (p) => {
  try {
    return await p;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
};
export const sahulatApi = {
  // ---------- auth ----------
  login: (d) => request("/auth/login", { method: "POST", ...json(d) }),
  register: (d) => request("/auth/register", { method: "POST", ...json(d) }),
  adminLogin: (d) => request("/auth/admin-login", { method: "POST", ...json(d) }),
  me: () => request("/auth/me"),
  // ---------- providers ----------
  getProviders: () => request("/providers"),
  getProviderById: (id) => orNull(request(`/providers/${id}`)),
  updateProviderVerification: (providerId, status) => request(`/admin/providers/${providerId}/verify`, { method: "PATCH", ...json({ status }) }),
  updateMyProviderProfile: (patch) => request("/providers/me", { method: "PATCH", ...json(patch) }),
  /** Upload an image (stored in MongoDB). Returns a public URL to save as photoUrl. */
  uploadImage: async (file) => {
    const data = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => reject(new ApiError("Could not read the image.", 0));
      r.readAsDataURL(file);
    });
    return (await request("/upload", { method: "POST", ...json({ data }) })).url;
  },
  // ---------- bookings ----------
  getBookings: () => request("/bookings"),
  createBooking: (payload) => request("/bookings", {
    method: "POST",
    ...json({
      providerId: payload.provider.id,
      area: payload.area,
      address: payload.address,
      date: payload.date,
      timeSlot: payload.timeSlot,
      notes: payload.notes
    })
  }),
  rateBooking: (bookingId, rating, comment) => request(`/bookings/${bookingId}/review`, { method: "POST", ...json({ rating, comment }) }),
  updateBookingStatus: (bookingId, status) => request(`/bookings/${bookingId}/status`, { method: "PATCH", ...json({ status }) }),
  // ---------- public tracking (no auth, limited fields) ----------
  trackBookingPublic: (trackingNumber) => orNull(request(`/track/${encodeURIComponent(trackingNumber.trim().toUpperCase())}`))
};
