import { applyDecorators } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth } from "@nestjs/swagger";

export function ApiAmenityBookingController() {
  return applyDecorators(
    ApiTags("Amenity Bookings"),
    ApiBearerAuth(),
    ApiResponse({ status: 401, description: "Unauthorized" }),
  );
}

export function ApiCreateBooking() {
  return applyDecorators(
    ApiOperation({ summary: "Book a society amenity slot" }),
    ApiResponse({ status: 201, description: "Amenity successfully booked" }),
    ApiResponse({ status: 400, description: "Invalid request payload or closed hours" }),
    ApiResponse({ status: 409, description: "Conflict: Capacity limit exceeded for this time slot" }),
  );
}

export function ApiGetMyBookings() {
  return applyDecorators(
    ApiOperation({ summary: "Get bookings of the currently logged-in user" }),
    ApiResponse({ status: 200, description: "User bookings returned successfully" }),
  );
}

export function ApiGetSocietyBookings() {
  return applyDecorators(
    ApiOperation({ summary: "Get all bookings for the society (Admins/Staff)" }),
    ApiResponse({ status: 200, description: "Society bookings returned successfully" }),
  );
}

export function ApiGetBookingDetail() {
  return applyDecorators(
    ApiOperation({ summary: "Retrieve detailed record of a booking" }),
    ApiResponse({ status: 200, description: "Booking details returned successfully" }),
    ApiResponse({ status: 404, description: "Booking not found" }),
  );
}

export function ApiUpdateBookingStatus() {
  return applyDecorators(
    ApiOperation({ summary: "Cancel or update status of a booking" }),
    ApiResponse({ status: 200, description: "Booking status updated successfully" }),
    ApiResponse({ status: 400, description: "Invalid status or cannot cancel completed booking" }),
    ApiResponse({ status: 404, description: "Booking not found" }),
  );
}
