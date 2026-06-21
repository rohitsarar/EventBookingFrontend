import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// ── Attach JWT to every request ────────────────────────────────
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ── Handle 401 globally ─────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        // Only redirect if not already on auth pages
        if (!window.location.pathname.startsWith("/auth")) {
          window.location.href = "/auth/login";
        }
      }
    }
    return Promise.reject(error);
  },
);

// ── Typed API methods ────────────────────────────────────────────
import type {
  ApiResponse,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  User,
  Event,
  EventWithSeats,
  ReservationPayload,
  Reservation,
  BookingPayload,
  BookingResult,
} from "@/types";

// Auth
export const authApi = {
  register: (data: RegisterPayload) =>
    api.post<ApiResponse<User>>("/auth/register", data),

  login: (data: LoginPayload) =>
    api.post<ApiResponse<LoginResponse>>("/auth/login", data),

  getMe: () => api.get<ApiResponse<User>>("/auth/me"),
};

// Events
export const eventsApi = {
  list: () => api.get<ApiResponse<Event[]>>("/events"),

  getById: (id: string) =>
    api.get<ApiResponse<EventWithSeats>>(`/events/${id}`),
};

// Reservation
export const reservationApi = {
  reserve: (data: ReservationPayload) =>
    api.post<ApiResponse<Reservation>>("/reserve", data),
};

// Booking
export const bookingApi = {
  confirm: (data: BookingPayload) =>
    api.post<ApiResponse<BookingResult>>("/bookings", data),
};
