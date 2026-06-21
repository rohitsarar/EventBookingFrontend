"use client";

import { useEffect, useState } from "react";
import { Clock, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReservationTimerProps {
  expiresAt: string;
  onExpire: () => void;
}

export function ReservationTimer({
  expiresAt,
  onExpire,
}: ReservationTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    const expiry = new Date(expiresAt).getTime();

    const tick = () => {
      const remaining = Math.max(0, Math.floor((expiry - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) onExpire();
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [expiresAt, onExpire]);

  if (!hasMounted) return null;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const isUrgent = secondsLeft <= 60;
  const isExpired = secondsLeft === 0;

  const progress = (() => {
    const total = 10 * 60; // 10 minutes
    return (secondsLeft / total) * 100;
  })();

  return (
    <div
      className={cn(
        "rounded-xl border p-4 space-y-3 transition-colors",
        isExpired
          ? "border-red-300 bg-red-50"
          : isUrgent
            ? "border-amber-300 bg-amber-50"
            : "border-violet-200 bg-violet-50",
      )}
    >
      <div className="flex items-center gap-2">
        {isUrgent ? (
          <AlertTriangle
            className={cn(
              "h-4 w-4",
              isExpired ? "text-red-500" : "text-amber-500",
            )}
          />
        ) : (
          <Clock className="h-4 w-4 text-violet-600" />
        )}
        <p className="text-sm font-medium">
          {isExpired
            ? "Reservation expired"
            : "Seats reserved — complete your booking"}
        </p>
      </div>

      {/* Countdown display */}
      <div
        className={cn(
          "text-3xl font-mono font-bold tabular-nums tracking-wider",
          isExpired
            ? "text-red-600"
            : isUrgent
              ? "text-amber-600"
              : "text-violet-700",
        )}
      >
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full rounded-full bg-white/70 overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-1000",
            isExpired
              ? "bg-red-400"
              : isUrgent
                ? "bg-amber-400"
                : "bg-violet-500",
          )}
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-xs text-muted-foreground">
        Your seats will be released when the timer reaches zero.
      </p>
    </div>
  );
}
