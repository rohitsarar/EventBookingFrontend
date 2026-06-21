import Link from "next/link";
import { Calendar, MapPin, Users, Ticket, IndianRupee } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Event } from "@/types";
import { format } from "date-fns";

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const date = new Date(event.date);
  const isSoldOut = event.availableSeats === 0;
  const isAlmostFull =
    !isSoldOut && event.availableSeats <= event.totalSeats * 0.1;
  const availabilityPct = Math.round(
    (event.availableSeats / event.totalSeats) * 100,
  );

  return (
    <Card className="group flex flex-col overflow-hidden border border-border/70 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-100/50 transition-all duration-300">
      {/* Colorful top strip — hashed from event name */}
      <div
        className="h-1.5 w-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
        style={{ opacity: 0.8 + (event._id.charCodeAt(0) % 3) * 0.07 }}
      />

      <CardContent className="flex flex-col gap-4 p-5 flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-base leading-snug line-clamp-2 group-hover:text-violet-700 transition-colors">
            {event.name}
          </h3>
          {isSoldOut ? (
            <Badge variant="destructive" className="shrink-0 text-xs">
              Sold out
            </Badge>
          ) : isAlmostFull ? (
            <Badge className="shrink-0 text-xs bg-amber-100 text-amber-700 border-amber-200">
              Almost full
            </Badge>
          ) : (
            <Badge className="shrink-0 text-xs bg-emerald-50 text-emerald-700 border-emerald-200">
              Available
            </Badge>
          )}
        </div>

        {/* Meta info */}
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-violet-500" />
            <span>{format(date, "EEE, d MMM yyyy · h:mm a")}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-violet-500" />
            <span className="line-clamp-1">{event.venue}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-violet-500" />
            <span>
              {event.availableSeats} / {event.totalSeats} seats left
            </span>
          </div>
        </div>

        {/* Availability bar */}
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                isSoldOut
                  ? "bg-red-400"
                  : isAlmostFull
                    ? "bg-amber-400"
                    : "bg-emerald-400"
              }`}
              style={{ width: `${availabilityPct}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {availabilityPct}% available
          </p>
        </div>

        {event.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {event.description}
          </p>
        )}
      </CardContent>

      <CardFooter className="px-5 pb-5 pt-0 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1 font-semibold text-sm">
          <IndianRupee className="h-3.5 w-3.5" />
          <span>
            {event.price === 0 ? "Free" : event.price.toLocaleString()}
          </span>
        </div>
        <Button
          size="sm"
          disabled={isSoldOut}
          className="bg-violet-600 hover:bg-violet-700 disabled:opacity-50"
          asChild={!isSoldOut}
        >
          {isSoldOut ? (
            <span>Sold Out</span>
          ) : (
            <Link href={`/events/${event._id}`}>
              <Ticket className="h-3.5 w-3.5 mr-1.5" />
              Book Seats
            </Link>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
