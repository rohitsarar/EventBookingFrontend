import { useQuery } from "@tanstack/react-query";
import { eventsApi } from "@/lib/api";
import type { Event, EventWithSeats } from "@/types";
import { AxiosError } from "axios";

export const EVENT_KEYS = {
  all: ["events"] as const,
  detail: (id: string) => ["events", id] as const,
};

/**
 * Fetch the full list of events.
 */
export function useEvents() {
  return useQuery<Event[], AxiosError>({
    queryKey: EVENT_KEYS.all,
    queryFn: async () => {
      const res = await eventsApi.list();
      return res.data.data ?? [];
    },
  });
}

/**
 * Fetch a single event with its seat grid.
 */
export function useEventWithSeats(eventId: string) {
  return useQuery<EventWithSeats, AxiosError>({
    queryKey: EVENT_KEYS.detail(eventId),
    queryFn: async () => {
      const res = await eventsApi.getById(eventId);
      return res.data.data!;
    },
    enabled: !!eventId,
    // Refresh seats every 15 seconds to show live status changes
    refetchInterval: 15_000,
  });
}
