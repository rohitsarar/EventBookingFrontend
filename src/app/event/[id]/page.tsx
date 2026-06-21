"use client";

import { useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { useEventWithSeats } from "@/hooks/useEvents";
import { useReserveSeatsMutation } from "@/Hooks/useReservation";
import { useConfirmBookingMutation } from "@/Hooks/useBooking";
import { useAuth } from "@/provider/AuthProvider";
import { SeatGrid } from "@/components/event/SeatGrid";
import { SeatLegend } from "@/components/event/SeatLegend";
import { ReservationTimer } from "@/components/booking/ReservationTimer";
import { BookingConfirmModal } from "@/components/booking/BookingConfirmModal";
import { LoadingSpinner, ErrorState } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  MapPin,
  Users,
  IndianRupee,
  ArrowLeft,
  Ticket,
  Loader2,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { toast } from "sonner";
import type { Reservation, BookingResult } from "@/types";
import { AxiosError } from "axios";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  // ── Data fetching ───────────────────────────────────────────────
  const { data, isLoading, isError, error, refetch } = useEventWithSeats(id);

  // ── Local UI state ──────────────────────────────────────────────
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(
    null,
  );

  // ── Mutations ───────────────────────────────────────────────────
  const reserveMutation = useReserveSeatsMutation(id);
  const bookingMutation = useConfirmBookingMutation(id);

  // ── Seat toggle ─────────────────────────────────────────────────
  const handleToggleSeat = useCallback((seatNumber: string) => {
    setSelectedSeats((prev) =>
      prev.includes(seatNumber)
        ? prev.filter((s) => s !== seatNumber)
        : [...prev, seatNumber],
    );
  }, []);

  // ── Reserve ─────────────────────────────────────────────────────
  const handleReserve = async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to reserve seats");
      router.push(`/auth/login?redirect=/events/${id}`);
      return;
    }
    if (selectedSeats.length === 0) {
      toast.warning("Select at least one seat");
      return;
    }

    try {
      const res = await reserveMutation.mutateAsync({
        eventId: id,
        seatNumbers: selectedSeats,
      });
      setReservation(res);
      setSelectedSeats([]);
      toast.success(
        `${res.seatNumbers.length} seat(s) reserved for 10 minutes!`,
      );
    } catch (err) {
      const msg =
        (err as AxiosError<any>)?.response?.data?.message ??
        "Failed to reserve seats. They may have just been taken.";
      toast.error(msg);
    }
  };

  // ── Confirm booking ─────────────────────────────────────────────
  const handleConfirmBooking = async () => {
    if (!reservation) return;
    try {
      const result = await bookingMutation.mutateAsync({
        reservationId: reservation.reservationId,
      });
      setBookingResult(result);
      setReservation(null);
    } catch (err) {
      const msg =
        (err as AxiosError<any>)?.response?.data?.message ??
        "Booking failed. Your reservation may have expired.";
      toast.error(msg);
      setModalOpen(false);
    }
  };

  // ── Reservation expired ─────────────────────────────────────────
  const handleExpired = useCallback(() => {
    setReservation(null);
    toast.warning("Reservation expired. Please select seats again.");
    refetch();
  }, [refetch]);

  // ── Modal close ─────────────────────────────────────────────────
  const handleModalClose = () => {
    setModalOpen(false);
    if (bookingResult) {
      setBookingResult(null);
      router.push("/");
    }
  };

  // ── Render ──────────────────────────────────────────────────────
  if (isLoading) return <LoadingSpinner label="Loading event…" />;

  if (isError || !data)
    return (
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <ErrorState
          message={
            (error as AxiosError<any>)?.response?.data?.message ??
            "Event not found."
          }
        />
        <div className="mt-4">
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to events
            </Link>
          </Button>
        </div>
      </div>
    );

  const { event, seats } = data;
  const totalPrice = selectedSeats.length * event.price;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-violet-600 transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> All events
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        {/* ── Left: seat grid ──────────────────────────────────── */}
        <div className="space-y-6">
          {/* Event title */}
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{event.name}</h1>
            {event.description && (
              <p className="mt-1 text-muted-foreground">{event.description}</p>
            )}
          </div>

          {/* Live refresh indicator */}
          <div className="flex items-center justify-between">
            <SeatLegend />
            <button
              onClick={() => refetch()}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-violet-600"
            >
              <RefreshCw className="h-3 w-3" />
              Refresh
            </button>
          </div>

          {/* Seat grid */}
          <div className="rounded-xl border bg-card p-4 sm:p-6">
            <SeatGrid
              seats={seats}
              selectedSeats={selectedSeats}
              onToggleSeat={handleToggleSeat}
              maxSelection={10}
            />
          </div>

          {selectedSeats.length > 0 && (
            <p className="text-sm text-muted-foreground text-center">
              {selectedSeats.length} seat(s) selected:{" "}
              <span className="font-semibold text-foreground">
                {selectedSeats.join(", ")}
              </span>
            </p>
          )}
        </div>

        {/* ── Right: sidebar ───────────────────────────────────── */}
        <div className="space-y-4">
          {/* Event info card */}
          <div className="rounded-xl border bg-card p-5 space-y-4">
            <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
              Event details
            </h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <Calendar className="h-4 w-4 mt-0.5 shrink-0 text-violet-500" />
                <div>
                  <p className="font-medium">
                    {format(new Date(event.date), "EEEE, d MMMM yyyy")}
                  </p>
                  <p className="text-muted-foreground">
                    {format(new Date(event.date), "h:mm a")}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-violet-500" />
                <p>{event.venue}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4 shrink-0 text-violet-500" />
                <p>
                  <span className="font-medium">{event.availableSeats}</span> of{" "}
                  {event.totalSeats} seats available
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <IndianRupee className="h-4 w-4 shrink-0 text-violet-500" />
                <p>
                  {event.price === 0
                    ? "Free entry"
                    : `₹${event.price.toLocaleString()} per seat`}
                </p>
              </div>
            </div>
          </div>

          {/* Reservation timer */}
          {reservation && (
            <ReservationTimer
              expiresAt={reservation.expiresAt}
              onExpire={handleExpired}
            />
          )}

          {/* Action card */}
          <div className="rounded-xl border bg-card p-5 space-y-4">
            <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
              Your selection
            </h2>

            {selectedSeats.length > 0 ? (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {selectedSeats.map((sn) => (
                    <Badge
                      key={sn}
                      className="cursor-pointer bg-violet-100 text-violet-700 hover:bg-red-100 hover:text-red-700 transition-colors"
                      onClick={() => handleToggleSeat(sn)}
                    >
                      {sn} ×
                    </Badge>
                  ))}
                </div>
                {event.price > 0 && (
                  <p className="text-sm text-muted-foreground">
                    Subtotal:{" "}
                    <span className="font-semibold text-foreground">
                      ₹{totalPrice.toLocaleString()}
                    </span>
                  </p>
                )}
              </div>
            ) : reservation ? (
              <p className="text-sm text-muted-foreground">
                Seats reserved:{" "}
                <span className="font-semibold text-foreground">
                  {reservation.seatNumbers.join(", ")}
                </span>
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Click seats on the grid to select them.
              </p>
            )}

            <Separator />

            {/* CTA buttons */}
            {!reservation ? (
              <Button
                className="w-full bg-violet-600 hover:bg-violet-700"
                disabled={
                  selectedSeats.length === 0 || reserveMutation.isPending
                }
                onClick={handleReserve}
              >
                {reserveMutation.isPending && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {reserveMutation.isPending
                  ? "Reserving…"
                  : `Reserve ${selectedSeats.length || ""} seat${selectedSeats.length !== 1 ? "s" : ""}`}
              </Button>
            ) : (
              <Button
                className="w-full bg-emerald-600 hover:bg-emerald-700"
                onClick={() => setModalOpen(true)}
              >
                <Ticket className="mr-2 h-4 w-4" />
                Confirm booking
              </Button>
            )}

            {!isAuthenticated && (
              <p className="text-center text-xs text-muted-foreground">
                <Link
                  href={`/auth/login?redirect=/events/${id}`}
                  className="text-violet-600 hover:underline"
                >
                  Sign in
                </Link>{" "}
                to book seats
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Confirm modal */}
      <BookingConfirmModal
        open={modalOpen}
        reservation={reservation}
        isConfirming={bookingMutation.isPending}
        bookingResult={bookingResult}
        onConfirm={handleConfirmBooking}
        onClose={handleModalClose}
      />
    </div>
  );
}
