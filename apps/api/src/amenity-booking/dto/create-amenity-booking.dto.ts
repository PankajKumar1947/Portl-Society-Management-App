import { createZodDto } from "nestjs-zod";
import { createBookingSchema } from "@repo/schema";
import { z } from "zod";

const dateStringSchema = z
  .string()
  .refine((val) => !Number.isNaN(Date.parse(val)), {
    message: "Invalid date",
  });

const createBookingDtoSchema = createBookingSchema.extend({
  startTime: dateStringSchema,
  endTime: dateStringSchema,
});

export class CreateAmenityBookingDto extends createZodDto(
  createBookingDtoSchema,
) {
  amenityId!: string;
  startTime!: string;
  endTime!: string;
  attendeesCount!: number;
  paymentDetails?: Record<string, unknown>;
  notes?: string;
}
