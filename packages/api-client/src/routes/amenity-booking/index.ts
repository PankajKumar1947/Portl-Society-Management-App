import { apiClient } from "../../services/axios-instance";
import { CreateBookingBody, UpdateBookingStatusBody, AmenityBookingData, BookingFilterOptions } from "@repo/schema";
import { amenityBookingQueries } from "../../react-queries/amenity-booking";

export const createAmenityBooking = async (data: CreateBookingBody): Promise<AmenityBookingData> => {
  const res = await apiClient.post(amenityBookingQueries.create.endpoint, data);
  return res.data.data;
};

export const getMyAmenityBookings = async (params?: BookingFilterOptions): Promise<AmenityBookingData[]> => {
  const res = await apiClient.get(amenityBookingQueries.myList.endpoint, { params });
  return res.data.data;
};

export const getSocietyAmenityBookings = async (params?: BookingFilterOptions): Promise<AmenityBookingData[]> => {
  const res = await apiClient.get(amenityBookingQueries.societyList.endpoint, { params });
  return res.data.data;
};

export const getAmenityBookingDetail = async (id: string): Promise<AmenityBookingData> => {
  const query = amenityBookingQueries.detail(id);
  const res = await apiClient.get(query.endpoint);
  return res.data.data;
};

export const updateAmenityBookingStatus = async (
  id: string,
  data: UpdateBookingStatusBody,
): Promise<AmenityBookingData> => {
  const query = amenityBookingQueries.updateStatus(id);
  const res = await apiClient.patch(query.endpoint, data);
  return res.data.data;
};

export const getAmenityBookingsByAmenity = async (amenityId: string): Promise<AmenityBookingData[]> => {
  const query = amenityBookingQueries.byAmenity(amenityId);
  const res = await apiClient.get(query.endpoint);
  return res.data.data;
};
