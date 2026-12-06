import {
  Booking,
  BookingStatus,
  Provider,
  PublicTrackingInfo,
  User,
  UserRole,
  VerificationStatus,
} from '../types/sahulat';

// Set VITE_API_URL to your deployed backend, e.g. https://sahulat-api.vercel.app/api
const API_BASE_URL = (
  (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:5000/api'
).replace(/\/$/, '');
const TOKEN_KEY = 'sahulat_token_v1';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem(TOKEN_KEY);
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new ApiError('Cannot reach the server. Check your connection and VITE_API_URL.', 0);
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(body.message || 'Request failed', res.status);
  return body as T;
}

const json = (data: unknown): RequestInit => ({ body: JSON.stringify(data) });
const orNull = async <T,>(p: Promise<T>): Promise<T | null> => {
  try {
    return await p;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
};

export const sahulatApi = {
  // ---------- auth ----------
  login: (d: { email: string; password: string; role: UserRole }) =>
    request<{ token: string; user: User }>('/auth/login', { method: 'POST', ...json(d) }),
  register: (d: {
    name: string; email: string; password: string; phone: string; city: string; role: UserRole;
  }) => request<{ token: string; user: User }>('/auth/register', { method: 'POST', ...json(d) }),
  me: () => request<{ user: User }>('/auth/me'),

  // ---------- providers ----------
  getProviders: () => request<Provider[]>('/providers'),
  getProviderById: (id: string) => orNull(request<Provider>(`/providers/${id}`)),
  updateProviderVerification: (providerId: string, status: VerificationStatus) =>
    request<Provider[]>(`/admin/providers/${providerId}/verify`, { method: 'PATCH', ...json({ status }) }),
  updateMyProviderProfile: (patch: Partial<Provider>) =>
    request<Provider>('/providers/me', { method: 'PATCH', ...json(patch) }),
  /** Upload an image (stored in MongoDB). Returns a public URL to save as photoUrl. */
  uploadImage: async (file: File): Promise<string> => {
    const data = await new Promise<string>((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result as string);
      r.onerror = () => reject(new ApiError('Could not read the image.', 0));
      r.readAsDataURL(file);
    });
    return (await request<{ url: string }>('/upload', { method: 'POST', ...json({ data }) })).url;
  },

  // ---------- bookings ----------
  getBookings: () => request<Booking[]>('/bookings'),
  createBooking: (payload: {
    customerId: string; customerName: string; customerPhone: string; provider: Provider;
    area: string; address: string; date: string; timeSlot: Booking['timeSlot']; notes: string;
  }) =>
    request<Booking>('/bookings', {
      method: 'POST',
      ...json({
        providerId: payload.provider.id, area: payload.area, address: payload.address,
        date: payload.date, timeSlot: payload.timeSlot, notes: payload.notes,
      }),
    }),
  updateBookingStatus: (bookingId: string, status: BookingStatus) =>
    request<Booking[]>(`/bookings/${bookingId}/status`, { method: 'PATCH', ...json({ status }) }),

  // ---------- public tracking (no auth, limited fields) ----------
  trackBookingPublic: (trackingNumber: string) =>
    orNull(request<PublicTrackingInfo>(`/track/${encodeURIComponent(trackingNumber.trim().toUpperCase())}`)),
};
