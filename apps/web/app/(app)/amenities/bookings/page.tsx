import { PageHeader } from "@/components/page-header";
import { BookingsList } from "../_components/bookings-list";

export default function AmenityBookingsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="My Bookings"
        description="View upcoming, past, and cancelled amenity reservations."
      />
      <BookingsList />
    </div>
  );
}
