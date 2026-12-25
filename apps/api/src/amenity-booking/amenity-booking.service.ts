import { Injectable, NotFoundException, BadRequestException, ConflictException } from "@nestjs/common";
import { CreateAmenityBookingDto } from "./dto/create-amenity-booking.dto";
import { AmenityBookingRepository } from "./amenity-booking.repository";
import { AmenityRepository } from "../amenity/amenity.repository";
import { AmenityBookingDocument } from "./entities/amenity-booking.entity";
import { BookingStatus, BookingFilterOptions } from "@repo/schema";

@Injectable()
export class AmenityBookingService {
  constructor(
    private readonly bookingRepository: AmenityBookingRepository,
    private readonly amenityRepository: AmenityRepository,
  ) {}

  private timeToMinutes(timeStr: string): number {
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + m;
  }

  private getMinutesFromMidnight(date: Date): number {
    return date.getHours() * 60 + date.getMinutes();
  }

  async create(
    societyId: string,
    userId: string,
    dto: CreateAmenityBookingDto,
  ): Promise<AmenityBookingDocument> {
    const start = new Date(dto.startTime);
    const end = new Date(dto.endTime);

    if (start >= end) {
      throw new BadRequestException("Start time must be before end time");
    }

    // 1. Fetch Amenity
    const amenity = await this.amenityRepository.findById(dto.amenityId, societyId);
    if (!amenity) {
      throw new NotFoundException(`Amenity with ID "${dto.amenityId}" not found`);
    }

    if (amenity.status !== "ACTIVE") {
      throw new BadRequestException(`Amenity "${amenity.name}" is currently ${amenity.status.toLowerCase()}`);
    }

    if (!amenity.bookingRequired) {
      throw new BadRequestException(`Booking is not required for amenity "${amenity.name}"`);
    }

    // 2. Validate Operating Hours
    const dayOfWeek = start.getDay(); // 0 (Sunday) to 6 (Saturday)
    const operatingHour = amenity.openHours.find((oh) => oh.dayOfWeek === dayOfWeek);

    if (!operatingHour || operatingHour.isClosed) {
      throw new BadRequestException(`Amenity is closed on this day of the week`);
    }

    const requestedStartMin = this.getMinutesFromMidnight(start);
    const requestedEndMin = this.getMinutesFromMidnight(end);
    const openMin = this.timeToMinutes(operatingHour.openTime);
    const closeMin = this.timeToMinutes(operatingHour.closeTime);

    if (requestedStartMin < openMin || requestedEndMin > closeMin) {
      throw new BadRequestException(
        `Requested booking time is outside operating hours (${operatingHour.openTime} - ${operatingHour.closeTime})`,
      );
    }

    // 3. Validate Slot Duration if specified
    if (amenity.bookingDuration) {
      const requestedDurationMin = (end.getTime() - start.getTime()) / (1000 * 60);
      if (requestedDurationMin !== amenity.bookingDuration) {
        throw new BadRequestException(
          `Booking duration must be exactly ${amenity.bookingDuration} minutes`,
        );
      }
    }

    // 4. Capacity & Overlap Validation
    const overlapping = await this.bookingRepository.findOverlappingBookings(
      dto.amenityId,
      start,
      end,
    );

    const activeAttendeesCount = overlapping.reduce((sum, b) => sum + b.attendeesCount, 0);

    if (activeAttendeesCount + dto.attendeesCount > amenity.capacity) {
      throw new ConflictException(
        `Capacity exceeded for this time slot. Available capacity: ${amenity.capacity - activeAttendeesCount}`,
      );
    }

    // 5. Create Booking
    return this.bookingRepository.create({
      ...dto,
      startTime: start,
      endTime: end,
      societyId,
      userId,
      status: "CONFIRMED", // Auto-confirmed since capacity is validated
    });
  }

  async findOne(bookingId: string, societyId: string): Promise<AmenityBookingDocument> {
    const booking = await this.bookingRepository.findById(bookingId, societyId);
    if (!booking) {
      throw new NotFoundException(`Amenity booking with ID "${bookingId}" not found`);
    }
    return booking;
  }

  async findByUser(
    userId: string,
    societyId: string,
    filters?: BookingFilterOptions,
  ): Promise<AmenityBookingDocument[]> {
    let amenityIds: string[] | undefined;

    if (filters?.search) {
      const matchingAmenities = await this.amenityRepository.findBySocietyWithFilters(societyId, {
        search: filters.search,
      });
      amenityIds = matchingAmenities.map((a) => a.amenityId);
      if (amenityIds.length === 0) {
        return [];
      }
    }

    return this.bookingRepository.findByUser(userId, societyId, {
      ...filters,
      amenityIds,
    });
  }

  async findBySociety(
    societyId: string,
    filters?: BookingFilterOptions,
  ): Promise<AmenityBookingDocument[]> {
    let amenityIds: string[] | undefined;

    if (filters?.search) {
      const matchingAmenities = await this.amenityRepository.findBySocietyWithFilters(societyId, {
        search: filters.search,
      });
      amenityIds = matchingAmenities.map((a) => a.amenityId);
      if (amenityIds.length === 0) {
        return [];
      }
    }

    return this.bookingRepository.findBySociety(societyId, {
      ...filters,
      amenityIds,
    });
  }

  async findByAmenity(amenityId: string, societyId: string): Promise<AmenityBookingDocument[]> {
    return this.bookingRepository.findByAmenity(amenityId, societyId);
  }

  async updateStatus(
    bookingId: string,
    societyId: string,
    status: BookingStatus,
  ): Promise<AmenityBookingDocument> {
    const booking = await this.findOne(bookingId, societyId);

    if (status === "CANCELLED" && booking.status === "COMPLETED") {
      throw new BadRequestException("Cannot cancel a completed booking");
    }

    const updated = await this.bookingRepository.updateStatus(bookingId, societyId, status);
    if (!updated) {
      throw new NotFoundException(`Amenity booking with ID "${bookingId}" not found for update`);
    }
    return updated;
  }
}
