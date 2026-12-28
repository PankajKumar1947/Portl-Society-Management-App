import type { Metadata } from "next";
import { BookingsList } from "../_components/bookings-list";

export const metadata: Metadata = {
  title: "My Bookings · portl",
  description: "View upcoming, past, and cancelled amenity reservations.",
};

export default function AmenityBookingsPage() {
  return <BookingsList />;
}
