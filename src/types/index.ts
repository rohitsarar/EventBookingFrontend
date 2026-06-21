// ─────────────────────────────────────────────────────────────
// API Response Shapes
// ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
  meta?: { total?: number };
  errors?: { field: string; message: string }[];
}

// ─────────────────────────────────────────────────────────────
// Auth
// ─────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  createdAt?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

// ─────────────────────────────────────────────────────────────
// Events
// ─────────────────────────────────────────────────────────────

export interface Event {
  _id: string;
  name: string;
  description: string;
  date: string;
  venue: string;
  totalSeats: number;
  availableSeats: number;
  price: number;
  createdAt: string;
}

// ─────────────────────────────────────────────────────────────
// Seats
// ─────────────────────────────────────────────────────────────

export type SeatStatus = "available" | "reserved" | "booked";

export interface Seat {
  _id: string;
  seatNumber: string;
  row: string;
  status: SeatStatus;
  reservedUntil?: string;
}

export interface EventWithSeats {
  event: Event;
  seats: Seat[];
}

// ─────────────────────────────────────────────────────────────
// Reservation
// ─────────────────────────────────────────────────────────────

export interface ReservationPayload {
  eventId: string;
  seatNumbers: string[];
}

export interface Reservation {
  reservationId: string;
  eventId: string;
  seatNumbers: string[];
  expiresAt: string;
  status: "active" | "expired" | "converted";
}

// ─────────────────────────────────────────────────────────────
// Booking
// ─────────────────────────────────────────────────────────────

export interface BookingPayload {
  reservationId: string;
}

export interface BookingResult {
  reservationId: string;
  eventId: string;
  seatNumbers: string[];
  bookedAt: string;
}
