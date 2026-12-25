import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { AmenityBooking, AmenityBookingDocument } from "./entities/amenity-booking.entity";
import { BookingStatus, BookingFilterOptions } from "@repo/schema";

@Injectable()
export class AmenityBookingRepository {
  constructor(
    @InjectModel(AmenityBooking.name)
    private readonly model: Model<AmenityBookingDocument>,
  ) {}

  async create(data: Partial<AmenityBooking>): Promise<AmenityBookingDocument> {
    const created = new this.model(data);
    return created.save();
  }

  async findById(bookingId: string, societyId: string): Promise<AmenityBookingDocument | null> {
    return this.model
      .findOne({ bookingId, societyId })
      .populate({ path: "amenity", populate: { path: "thumbnailFile" } })
      .populate("user")
      .exec();
  }

  async findByUser(
    userId: string,
    societyId: string,
    filters?: BookingFilterOptions & { amenityIds?: string[] },
  ): Promise<AmenityBookingDocument[]> {
    const query: Record<string, any> = { userId, societyId };

    if (filters?.amenityIds) {
      query.amenityId = { $in: filters.amenityIds };
    }

    if (filters?.filter) {
      const now = new Date();
      if (filters.filter === "upcoming") {
        query.status = { $in: ["CONFIRMED", "PENDING"] };
        query.endTime = { $gte: now };
      } else if (filters.filter === "past") {
        query.$or = [
          { status: "COMPLETED" },
          { status: { $in: ["CONFIRMED", "PENDING"] }, endTime: { $lt: now } },
        ];
      } else if (filters.filter === "cancelled") {
        query.status = "CANCELLED";
      }
    }

    return this.model
      .find(query)
      .sort({ startTime: -1 })
      .populate({ path: "amenity", populate: { path: "thumbnailFile" } })
      .exec();
  }

  async findBySociety(
    societyId: string,
    filters?: BookingFilterOptions & { amenityIds?: string[] },
  ): Promise<AmenityBookingDocument[]> {
    const query: Record<string, any> = { societyId };

    if (filters?.amenityIds) {
      query.amenityId = { $in: filters.amenityIds };
    }

    if (filters?.filter) {
      const now = new Date();
      if (filters.filter === "upcoming") {
        query.status = { $in: ["CONFIRMED", "PENDING"] };
        query.endTime = { $gte: now };
      } else if (filters.filter === "past") {
        query.$or = [
          { status: "COMPLETED" },
          { status: { $in: ["CONFIRMED", "PENDING"] }, endTime: { $lt: now } },
        ];
      } else if (filters.filter === "cancelled") {
        query.status = "CANCELLED";
      }
    }

    return this.model
      .find(query)
      .sort({ startTime: -1 })
      .populate({ path: "amenity", populate: { path: "thumbnailFile" } })
      .populate("user")
      .exec();
  }

  async findByAmenity(amenityId: string, societyId: string): Promise<AmenityBookingDocument[]> {
    return this.model
      .find({ amenityId, societyId })
      .sort({ startTime: -1 })
      .populate("user")
      .exec();
  }

  async findOverlappingBookings(
    amenityId: string,
    startTime: Date,
    endTime: Date,
  ): Promise<AmenityBookingDocument[]> {
    return this.model
      .find({
        amenityId,
        status: { $in: ["CONFIRMED", "PENDING"] as BookingStatus[] },
        startTime: { $lt: endTime },
        endTime: { $gt: startTime },
      })
      .exec();
  }

  async updateStatus(
    bookingId: string,
    societyId: string,
    status: BookingStatus,
  ): Promise<AmenityBookingDocument | null> {
    return this.model
      .findOneAndUpdate(
        { bookingId, societyId },
        { $set: { status } },
        { returnDocument: "after" },
      )
      .populate({ path: "amenity", populate: { path: "thumbnailFile" } })
      .populate("user")
      .exec();
  }
}
