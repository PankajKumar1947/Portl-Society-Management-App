import { createZodDto } from "nestjs-zod";
import { createBookingSchema } from "@repo/schema";

export class CreateAmenityBookingDto extends createZodDto(createBookingSchema) {
  amenityId!: string;
  startTime!: Date;
  endTime!: Date;
  attendeesCount!: number;
  paymentDetails?: Record<string, any>;
  notes?: string;
}
