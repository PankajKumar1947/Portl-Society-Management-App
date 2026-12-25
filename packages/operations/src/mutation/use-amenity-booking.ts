import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAmenityBooking, updateAmenityBookingStatus, amenityBookingQueries } from "@repo/api-client";
import { CreateBookingBody, UpdateBookingStatusBody, AmenityBookingData } from "@repo/schema";

export const useCreateAmenityBooking = () => {
  const queryClient = useQueryClient();
  return useMutation<AmenityBookingData, Error, CreateBookingBody>({
    mutationKey: amenityBookingQueries.create.key,
    mutationFn: (data: CreateBookingBody) => createAmenityBooking(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: amenityBookingQueries.myList.key });
      queryClient.invalidateQueries({ queryKey: amenityBookingQueries.societyList.key });
    },
  });
};

export const useUpdateAmenityBookingStatus = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation<AmenityBookingData, Error, UpdateBookingStatusBody>({
    mutationKey: amenityBookingQueries.updateStatus(id).key,
    mutationFn: (data: UpdateBookingStatusBody) => updateAmenityBookingStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: amenityBookingQueries.myList.key });
      queryClient.invalidateQueries({ queryKey: amenityBookingQueries.societyList.key });
      queryClient.invalidateQueries({ queryKey: amenityBookingQueries.detail(id).key });
    },
  });
};
