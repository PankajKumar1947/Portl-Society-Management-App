import z from "zod";

export const BOOKING_STATUSES = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"] as const;
export const PAYMENT_STATUSES = ["PENDING", "PAID", "REFUNDED"] as const;

export const bookingStatusSchema = z.enum(BOOKING_STATUSES);
export const paymentStatusSchema = z.enum(PAYMENT_STATUSES);

export const amenityBookingSchema = z.object({
  bookingId: z.string(),
  amenityId: z.string(),
  societyId: z.string(),
  userId: z.string(),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  attendeesCount: z.number().min(1).default(1),
  status: bookingStatusSchema.default("CONFIRMED"),
  paymentStatus: paymentStatusSchema.default("PENDING"),
  paymentDetails: z.record(z.string(), z.unknown()).optional(),
  notes: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createBookingSchema = amenityBookingSchema.omit({
  bookingId: true,
  societyId: true,
  userId: true,
  status: true,
  paymentStatus: true,
  createdAt: true,
  updatedAt: true,
});

export const updateBookingStatusSchema = z.object({
  status: bookingStatusSchema,
});

export const bookingFilterSchema = z.object({
  filter: z.enum(["upcoming", "past", "cancelled"]).optional(),
  search: z.string().optional(),
});
