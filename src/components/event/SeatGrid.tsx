"use client";

import { cn } from "@/lib/utils";
import type { Seat, SeatStatus } from "@/types";

interface SeatGridProps {
  seats: Seat[];
  selectedSeats: string[];
  onToggleSeat: (seatNumber: string) => void;
  maxSelection?: number;
}

const statusStyles: Record<SeatStatus, string> = {
  available:
    "bg-white border-slate-300 hover:border-violet-500 hover:bg-violet-50 cursor-pointer text-slate-700",
  reserved: "bg-amber-50 border-amber-300 cursor-not-allowed text-amber-500",
  booked:
    "bg-slate-100 border-slate-200 cursor-not-allowed text-slate-400 line-through",
};

const selectedStyle =
  "bg-violet-600 border-violet-600 text-white shadow-md shadow-violet-200 hover:bg-violet-700 hover:border-violet-700 scale-110";

export function SeatGrid({
  seats,
  selectedSeats,
  onToggleSeat,
  maxSelection = 10,
}: SeatGridProps) {
  // Group seats by row
  const rowMap = seats.reduce<Record<string, Seat[]>>((acc, seat) => {
    if (!acc[seat.row]) acc[seat.row] = [];
    acc[seat.row].push(seat);
    return acc;
  }, {});

  const rows = Object.keys(rowMap).sort();

  const handleClick = (seat: Seat) => {
    if (seat.status !== "available") return;
    const isSelected = selectedSeats.includes(seat.seatNumber);
    if (!isSelected && selectedSeats.length >= maxSelection) return;
    onToggleSeat(seat.seatNumber);
  };

  return (
    <div className="w-full overflow-x-auto">
      {/* Stage indicator */}
      <div className="mb-6 flex justify-center">
        <div className="w-2/3 max-w-xs rounded-lg bg-slate-100 border border-slate-200 py-2 text-center text-xs font-medium tracking-widest uppercase text-slate-500">
          Stage / Screen
        </div>
      </div>

      {/* Seat rows */}
      <div className="space-y-2 min-w-max mx-auto w-fit">
        {rows.map((row) => {
          const rowSeats = rowMap[row].sort((a, b) =>
            a.seatNumber.localeCompare(b.seatNumber, undefined, {
              numeric: true,
            }),
          );
          return (
            <div key={row} className="flex items-center gap-2">
              {/* Row label */}
              <span className="w-6 text-center text-xs font-semibold text-muted-foreground shrink-0">
                {row}
              </span>

              {/* Seats */}
              <div className="flex gap-1.5">
                {rowSeats.map((seat) => {
                  const isSelected = selectedSeats.includes(seat.seatNumber);
                  return (
                    <button
                      key={seat._id}
                      onClick={() => handleClick(seat)}
                      disabled={seat.status !== "available"}
                      title={`Seat ${seat.seatNumber} — ${seat.status}`}
                      className={cn(
                        "h-8 w-8 rounded-md border text-[10px] font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
                        isSelected ? selectedStyle : statusStyles[seat.status],
                      )}
                    >
                      {seat.seatNumber.replace(row, "")}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
