import { useMutation, useQueryClient } from "@tanstack/react-query";
import { bookingApi } from "@/lib/api";
import type { BookingResult, BookingPayload } from "@/types";
import { AxiosError } from "axios";
import { EVENT_KEYS } from "@/hooks/useEvents";

/**
 * Confirm booking mutation.
 * On success, invalidates event cache so seat grid reflects booked status.
 */
export function useConfirmBookingMutation(eventId: string) {
  const queryClient = useQueryClient();

  return useMutation<BookingResult, AxiosError, BookingPayload>({
    mutationFn: async (payload) => {
      const res = await bookingApi.confirm(payload);
      return res.data.data!;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: EVENT_KEYS.detail(eventId) });
      queryClient.invalidateQueries({ queryKey: EVENT_KEYS.all });
    },
  });
}
