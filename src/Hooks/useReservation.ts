import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reservationApi } from "@/lib/api";
import type { Reservation, ReservationPayload } from "@/types";
import { AxiosError } from "axios";
import { EVENT_KEYS } from "@/hooks/useEvents";

/**
 * Reserve seats mutation.
 * On success, invalidates the event+seats cache to reflect updated statuses.
 */
export function useReserveSeatsMutation(eventId: string) {
  const queryClient = useQueryClient();

  return useMutation<Reservation, AxiosError, ReservationPayload>({
    mutationFn: async (payload) => {
      const res = await reservationApi.reserve(payload);
      return res.data.data!;
    },
    onSuccess: () => {
      // Refresh seat grid to show updated reserved statuses
      queryClient.invalidateQueries({ queryKey: EVENT_KEYS.detail(eventId) });
    },
  });
}
