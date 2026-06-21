"use client";

import { useEvents } from "@/hooks/useEvents";
import { EventCard } from "@/components/event/EventCard";
import {
  LoadingSpinner,
  EmptyState,
  ErrorState,
} from "@/components/common/index";
import { Ticket, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState, useMemo } from "react";

export default function HomePage() {
  const { data: events, isLoading, isError, error } = useEvents();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!events) return [];
    if (!query.trim()) return events;
    const q = query.toLowerCase();
    return events.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.description?.toLowerCase().includes(q),
    );
  }, [events, query]);

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      {/* Hero header */}
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
          <Ticket className="h-3 w-3" />
          Live events
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Find &amp; book your{" "}
          <span className="text-violet-600">perfect seat</span>
        </h1>
        <p className="text-muted-foreground max-w-xl">
          Browse upcoming events, pick your seats on an interactive grid, and
          confirm your booking in under a minute.
        </p>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search events or venues…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* States */}
      {isLoading && <LoadingSpinner label="Fetching events…" />}

      {isError && (
        <ErrorState
          message={
            (error as any)?.response?.data?.message ??
            "Failed to load events. Please try again."
          }
        />
      )}

      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState
          title={query ? "No events match your search" : "No events available"}
          description={
            query
              ? "Try different keywords."
              : "Check back soon for upcoming events."
          }
        />
      )}

      {/* Grid */}
      {!isLoading && !isError && filtered.length > 0 && (
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            Showing {filtered.length} event{filtered.length !== 1 ? "s" : ""}
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
