import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { AmenityBookingService } from "./amenity-booking.service";
import { AmenityBookingController } from "./amenity-booking.controller";
import { AmenityBookingRepository } from "./amenity-booking.repository";
import { AmenityBooking, AmenityBookingSchema } from "./entities/amenity-booking.entity";
import { AmenityModule } from "../amenity/amenity.module";
import { TokenModule } from "../shared/token/token.module";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: AmenityBooking.name, schema: AmenityBookingSchema }]),
    AmenityModule,
    TokenModule,
  ],
  controllers: [AmenityBookingController],
  providers: [AmenityBookingService, AmenityBookingRepository],
  exports: [AmenityBookingService, AmenityBookingRepository],
})
export class AmenityBookingModule {}
