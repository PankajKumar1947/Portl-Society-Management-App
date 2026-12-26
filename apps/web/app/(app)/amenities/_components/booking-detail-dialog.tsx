"use client";

import Link from "next/link";
import { format } from "date-fns";
import { ArrowRightIcon } from "lucide-react";
import type { AmenityBookingData } from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { InfoField, InfoGrid } from "@/components/info";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function BookingDetailDialog({
  booking,
  onOpenChange,
  onCancel,
}: {
  booking: AmenityBookingData | null;
  onOpenChange: (open: boolean) => void;
  onCancel: (booking: AmenityBookingData) => void;
}) {
  const canCancel =
    booking?.status === "CONFIRMED" || booking?.status === "PENDING";

  const dateText = booking ? format(new Date(booking.startTime), "PPP") : "";
  const timeText = booking
    ? `${format(new Date(booking.startTime), "p")} – ${format(new Date(booking.endTime), "p")}`
    : "";
  const feeText = booking?.amenity?.bookingFee
    ? `₹${booking.amenity.bookingFee}`
    : "Free";

  return (
    <BaseModal
      open={booking !== null}
      onOpenChange={onOpenChange}
      title={booking?.amenity?.name ?? "Booking Details"}
      description="Reservation summary and payment status."
      size="md"
      footer={
        booking ? (
          <>
            {canCancel ? (
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => {
                  onOpenChange(false);
                  onCancel(booking);
                }}
              >
                Cancel booking
              </Button>
            ) : null}
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              onClick={() => onOpenChange(false)}
              render={<Link href={`/amenities/${booking.amenityId}`} />}
            >
              <span>View amenity</span>
              <ArrowRightIcon className="size-3.5" />
            </Button>
          </>
        ) : null
      }
    >
      {booking ? (
        <InfoGrid columns={2}>
          <InfoField variant="card" label="Date" value={dateText} />
          <InfoField variant="card" label="Time slot" value={timeText} />
          <InfoField
            variant="card"
            label="Attendees"
            value={String(booking.attendeesCount)}
          />
          <InfoField variant="card" label="Fee" value={feeText} />
          <InfoField
            variant="card"
            label="Status"
            value={<Badge variant="default">{booking.status}</Badge>}
          />
          <InfoField
            variant="card"
            label="Payment"
            value={<Badge variant="outline">{booking.paymentStatus}</Badge>}
          />
          {booking.notes ? (
            <InfoField variant="card" label="Notes" value={booking.notes} />
          ) : null}
        </InfoGrid>
      ) : null}
    </BaseModal>
  );
}
