import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Booking, CustomerDetails, LicenseDetails, PaymentRecord } from '../backend';

export function useListBookings() {
  const { actor, isFetching } = useActor();

  return useQuery<Booking[]>({
    queryKey: ['bookings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetBooking(bookingId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Booking>({
    queryKey: ['booking', bookingId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getBooking(bookingId);
    },
    enabled: !!actor && !isFetching && !!bookingId,
  });
}

export interface CreateBookingParams {
  bookingId: string;
  vehicleId: string;
  rentalStartDate: string;
  rentalEndDate: string;
  customerDetails: CustomerDetails;
  licenseDetails: LicenseDetails;
  paymentRecord: PaymentRecord;
}

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: CreateBookingParams) => {
      if (!actor) throw new Error('Actor not available');
      await actor.createBooking(
        params.bookingId,
        params.vehicleId,
        params.rentalStartDate,
        params.rentalEndDate,
        params.customerDetails,
        params.licenseDetails,
        params.paymentRecord,
      );
      return params.bookingId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}
