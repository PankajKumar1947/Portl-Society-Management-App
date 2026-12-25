import { useQuery } from "@tanstack/react-query";
import {
  getMyAmenityBookings,
  getSocietyAmenityBookings,
  getAmenityBookingDetail,
  getAmenityBookingsByAmenity,
  amenityBookingQueries,
} from "@repo/api-client";
import { AmenityBookingData, BookingFilterOptions } from "@repo/schema";

export const useGetMyAmenityBookings = (params?: BookingFilterOptions) => {
  return useQuery<AmenityBookingData[]>({
    queryKey: [...amenityBookingQueries.myList.key, params],
    queryFn: () => getMyAmenityBookings(params),
  });
};

export const useGetSocietyAmenityBookings = (params?: BookingFilterOptions) => {
  return useQuery<AmenityBookingData[]>({
    queryKey: [...amenityBookingQueries.societyList.key, params],
    queryFn: () => getSocietyAmenityBookings(params),
  });
};

export const useGetAmenityBookingDetail = (id: string, options?: { enabled?: boolean }) => {
  const query = amenityBookingQueries.detail(id);
  return useQuery<AmenityBookingData>({
    queryKey: query.key,
    queryFn: () => getAmenityBookingDetail(id),
    enabled: options?.enabled ?? !!id,
  });
};

export const useGetAmenityBookingsByAmenity = (amenityId: string, options?: { enabled?: boolean }) => {
  const query = amenityBookingQueries.byAmenity(amenityId);
  return useQuery<AmenityBookingData[]>({
    queryKey: query.key,
    queryFn: () => getAmenityBookingsByAmenity(amenityId),
    enabled: options?.enabled ?? !!amenityId,
  });
};
