"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, Ticket } from "lucide-react";
import type { BookingResult, Reservation } from "@/types";
import { format } from "date-fns";

interface BookingConfirmModalProps {
  open: boolean;
  reservation: Reservation | null;
  isConfirming: boolean;
  bookingResult: BookingResult | null;
  onConfirm: () => void;
  onClose: () => void;
}

export function BookingConfirmModal({
  open,
  reservation,
  isConfirming,
  bookingResult,
  onConfirm,
  onClose,
}: BookingConfirmModalProps) {
  const isSuccess = !!bookingResult;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md">
        {isSuccess ? (
          // ─── Success state ───────────────────────────────────
          <>
            <DialogHeader className="items-center text-center">
              <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <CheckCircle2 className="h-9 w-9 text-emerald-600" />
              </div>
              <DialogTitle className="text-xl">Booking confirmed!</DialogTitle>
              <DialogDescription>
                Your seats are now locked in. See you there!
              </DialogDescription>
            </DialogHeader>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                <Ticket className="h-4 w-4" />
                Booking details
              </div>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booking ID</span>
                  <span className="font-mono text-xs font-medium truncate max-w-[160px]">
                    {bookingResult.reservationId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Seats</span>
                  <span className="font-semibold">
                    {bookingResult.seatNumbers.join(", ")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booked at</span>
                  <span>
                    {format(new Date(bookingResult.bookedAt), "d MMM, h:mm a")}
                  </span>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button
                className="w-full bg-violet-600 hover:bg-violet-700"
                onClick={onClose}
              >
                Done
              </Button>
            </DialogFooter>
          </>
        ) : (
          // ─── Confirm state ───────────────────────────────────
          <>
            <DialogHeader>
              <DialogTitle>Confirm your booking</DialogTitle>
              <DialogDescription>
                Review your seats before confirming. This action cannot be
                undone.
              </DialogDescription>
            </DialogHeader>

            {reservation && (
              <div className="rounded-xl border bg-muted/40 p-4 space-y-3">
                <p className="text-sm font-medium">Selected seats</p>
                <div className="flex flex-wrap gap-2">
                  {reservation.seatNumbers.map((sn) => (
                    <span
                      key={sn}
                      className="rounded-md bg-violet-100 px-2.5 py-1 text-sm font-semibold text-violet-700"
                    >
                      {sn}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  {reservation.seatNumbers.length} seat
                  {reservation.seatNumbers.length !== 1 ? "s" : ""}
                </p>
              </div>
            )}

            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={isConfirming}
              >
                Cancel
              </Button>
              <Button
                className="bg-violet-600 hover:bg-violet-700"
                onClick={onConfirm}
                disabled={isConfirming}
              >
                {isConfirming && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isConfirming ? "Confirming…" : "Confirm booking"}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
