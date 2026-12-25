import z from "zod";
import {
  amenityBookingSchema,
  createBookingSchema,
  updateBookingStatusSchema,
  BOOKING_STATUSES,
  PAYMENT_STATUSES,
  bookingFilterSchema,
} from "./booking.schema";
import { ApiResponse } from "../shared/api.type";
import { AmenityData } from "./amenity.type";
import { User } from "../user/user.type";

export type BookingStatus = (typeof BOOKING_STATUSES)[number];
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export type AmenityBookingData = z.infer<typeof amenityBookingSchema> & {
  amenity?: AmenityData;
  user?: User;
};

export type CreateBookingBody = z.infer<typeof createBookingSchema>;
export type UpdateBookingStatusBody = z.infer<typeof updateBookingStatusSchema>;
export type BookingFilterOptions = z.infer<typeof bookingFilterSchema>;

export type AmenityBookingResponse = ApiResponse<AmenityBookingData>;
export type AmenityBookingListResponse = ApiResponse<AmenityBookingData[]>;
