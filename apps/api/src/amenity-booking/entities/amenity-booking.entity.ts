import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
import { BookingStatus, PaymentStatus } from "@repo/schema";
import * as crypto from "crypto";

@Schema({ timestamps: true, collection: "amenity_bookings" })
export class AmenityBooking {
  @Prop({
    required: true,
    unique: true,
    default: () => `abk_${crypto.randomBytes(10).toString("hex")}`,
  })
  bookingId: string;

  @Prop({ required: true, index: true })
  amenityId: string;

  @Prop({ required: true, index: true })
  societyId: string;

  @Prop({ required: true, index: true })
  userId: string;

  @Prop({ required: true, type: Date })
  startTime: Date;

  @Prop({ required: true, type: Date })
  endTime: Date;

  @Prop({ required: true, default: 1 })
  attendeesCount: number;

  @Prop({ required: true, type: String, default: "CONFIRMED" })
  status: BookingStatus;

  @Prop({ required: true, type: String, default: "PENDING" })
  paymentStatus: PaymentStatus;

  @Prop({ type: Object })
  paymentDetails?: Record<string, any>;

  @Prop()
  notes?: string;
}

export type AmenityBookingDocument = AmenityBooking & Document;
export const AmenityBookingSchema = SchemaFactory.createForClass(AmenityBooking);

// Virtual lookups for Amenity and User details
AmenityBookingSchema.virtual("amenity", {
  ref: "Amenity",
  localField: "amenityId",
  foreignField: "amenityId",
  justOne: true,
});

AmenityBookingSchema.virtual("user", {
  ref: "User",
  localField: "userId",
  foreignField: "userId",
  justOne: true,
});

AmenityBookingSchema.set("toJSON", { virtuals: true });
AmenityBookingSchema.set("toObject", { virtuals: true });
