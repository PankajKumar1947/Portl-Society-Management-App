import { createZodDto } from "nestjs-zod";
import { updateBookingStatusSchema, BookingStatus } from "@repo/schema";

export class UpdateAmenityBookingStatusDto extends createZodDto(updateBookingStatusSchema) {
  status!: BookingStatus;
}
