import { ApiBearerAuth } from "@nestjs/swagger";
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  UsePipes,
  Query,
} from "@nestjs/common";
import { AmenityBookingService } from "./amenity-booking.service";
import { CreateAmenityBookingDto } from "./dto/create-amenity-booking.dto";
import { UpdateAmenityBookingStatusDto } from "./dto/update-amenity-booking.dto";
import { JwtGuard } from "../auth/guards/jwt.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator";
import { ZodValidationPipe } from "../zod-validation.pipe";
import { TenantGuard } from "../auth/guards/tenant.guard";
import { UserRoles } from "@repo/schema";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import {
  ApiAmenityBookingController,
  ApiCreateBooking,
  ApiGetMyBookings,
  ApiGetSocietyBookings,
  ApiGetBookingDetail,
  ApiUpdateBookingStatus,
} from "./amenity-booking.docs";

@ApiAmenityBookingController()
@ApiBearerAuth("JWT-auth")
@Controller("amenity-bookings")
@UseGuards(JwtGuard, RolesGuard, TenantGuard)
@UsePipes(new ZodValidationPipe())
export class AmenityBookingController {
  constructor(private readonly service: AmenityBookingService) {}

  @Post()
  @ApiCreateBooking()
  async create(
    @Body() dto: CreateAmenityBookingDto,
    @CurrentUser("societyId") societyId: string,
    @CurrentUser("userId") userId: string,
  ) {
    const data = await this.service.create(societyId, userId, dto);
    return {
      success: true,
      message: "Amenity booked successfully",
      data,
    };
  }

  @Get("my")
  @ApiGetMyBookings()
  async findMyBookings(
    @CurrentUser("societyId") societyId: string,
    @CurrentUser("userId") userId: string,
    @Query("filter") filter?: "upcoming" | "past" | "cancelled",
    @Query("search") search?: string,
  ) {
    const data = await this.service.findByUser(userId, societyId, { filter, search });
    return {
      success: true,
      data,
    };
  }

  @Get("society")
  @Roles(UserRoles.ADMIN)
  @ApiGetSocietyBookings()
  async findSocietyBookings(
    @CurrentUser("societyId") societyId: string,
    @Query("filter") filter?: "upcoming" | "past" | "cancelled",
    @Query("search") search?: string,
  ) {
    const data = await this.service.findBySociety(societyId, { filter, search });
    return {
      success: true,
      data,
    };
  }

  @Get("amenity/:amenityId")
  @ApiGetSocietyBookings()
  async findByAmenity(
    @Param("amenityId") amenityId: string,
    @CurrentUser("societyId") societyId: string,
  ) {
    const data = await this.service.findByAmenity(amenityId, societyId);
    return {
      success: true,
      data,
    };
  }

  @Get(":bookingId")
  @ApiGetBookingDetail()
  async findOne(
    @Param("bookingId") bookingId: string,
    @CurrentUser("societyId") societyId: string,
  ) {
    const data = await this.service.findOne(bookingId, societyId);
    return {
      success: true,
      data,
    };
  }

  @Patch(":bookingId/status")
  @ApiUpdateBookingStatus()
  async updateStatus(
    @Param("bookingId") bookingId: string,
    @Body() dto: UpdateAmenityBookingStatusDto,
    @CurrentUser("societyId") societyId: string,
  ) {
    const data = await this.service.updateStatus(bookingId, societyId, dto.status);
    return {
      success: true,
      message: `Booking status updated to ${dto.status.toLowerCase()}`,
      data,
    };
  }
}
