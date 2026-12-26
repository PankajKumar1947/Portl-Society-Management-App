"use client";

import { useMemo, useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  useCreateAmenityBooking,
  useGetAmenityBookingsByAmenity,
} from "@repo/operations";
import type { AmenityData } from "@repo/schema";
import { BaseModal } from "@/components/base-modal";
import { InfoField, InfoGrid } from "@/components/info";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function BookAmenityDialog({
  open,
  onOpenChange,
  amenity,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amenity: AmenityData;
}) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [attendeesCount, setAttendeesCount] = useState(1);

  const { data: bookings = [] } = useGetAmenityBookingsByAmenity(
    amenity.amenityId,
    { enabled: open },
  );
  const { mutate: createBooking, isPending } = useCreateAmenityBooking();

  const dayOfWeek = selectedDate?.getDay() ?? 0;
  const operatingHour = useMemo(
    () => amenity.openHours?.find((oh) => oh.dayOfWeek === dayOfWeek),
    [amenity.openHours, dayOfWeek],
  );

  const slots = useMemo(() => {
    if (!selectedDate || !operatingHour || operatingHour.isClosed) return [];

    const result: {
      id: string;
      startTime: Date;
      endTime: Date;
      label: string;
      isFull: boolean;
    }[] = [];

    const durationMin = amenity.bookingDuration || 60;
    const [openH, openM] = operatingHour.openTime.split(":").map(Number);
    const [closeH, closeM] = operatingHour.closeTime.split(":").map(Number);

    let current = new Date(selectedDate);
    current.setHours(openH || 8, openM || 0, 0, 0);

    const limit = new Date(selectedDate);
    limit.setHours(closeH || 22, closeM || 0, 0, 0);

    let index = 0;
    while (current.getTime() + durationMin * 60 * 1000 <= limit.getTime()) {
      const start = new Date(current);
      const end = new Date(current.getTime() + durationMin * 60 * 1000);
      const label = `${format(start, "p")} – ${format(end, "p")}`;

      const overlapping = bookings.filter((b) => {
        if (b.status === "CANCELLED") return false;
        const bStart = new Date(b.startTime);
        const bEnd = new Date(b.endTime);
        return bStart < end && bEnd > start;
      });

      const bookedCount = overlapping.reduce(
        (sum, b) => sum + b.attendeesCount,
        0,
      );
      result.push({
        id: String(index++),
        startTime: start,
        endTime: end,
        label,
        isFull: bookedCount + attendeesCount > amenity.capacity,
      });

      current = new Date(current.getTime() + durationMin * 60 * 1000);
    }

    return result;
  }, [amenity, operatingHour, selectedDate, bookings, attendeesCount]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSelectedSlotId(null);
      setAttendeesCount(1);
    }
    onOpenChange(nextOpen);
  };

  const handleConfirm = () => {
    const slot = slots.find((s) => s.id === selectedSlotId);
    if (!slot) return;

    createBooking(
      {
        amenityId: amenity.amenityId,
        startTime: slot.startTime,
        endTime: slot.endTime,
        attendeesCount,
      },
      {
        onSuccess: () => {
          toast.success(`Booked ${amenity.name} for ${slot.label}.`);
          handleOpenChange(false);
        },
      },
    );
  };

  const feeLabel = amenity.bookingFee ? `₹${amenity.bookingFee}` : "Free";

  return (
    <BaseModal
      open={open}
      onOpenChange={handleOpenChange}
      title={`Book ${amenity.name}`}
      description="Pick a date, choose an available time slot, and confirm."
      size="lg"
    >
      <InfoGrid columns={2}>
        <div className="flex flex-col items-center rounded-xl border border-border p-2">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(day) => {
              if (day) {
                setSelectedDate(day);
                setSelectedSlotId(null);
              }
            }}
            disabled={
              open
                ? { before: new Date(new Date().setHours(0, 0, 0, 0)) }
                : undefined
            }
          />
        </div>

        <div className="flex flex-col gap-4">
          <InfoGrid columns={2} gap="sm">
            <InfoField variant="card" label="Fee" value={feeLabel} />
            <InfoField
              variant="card"
              label="Capacity"
              value={`${amenity.capacity} people`}
            />
          </InfoGrid>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="booking-attendees">Attendees</Label>
            <Input
              id="booking-attendees"
              type="number"
              min={1}
              max={amenity.capacity}
              value={attendeesCount}
              onChange={(event) => {
                const val = Number(event.target.value);
                setAttendeesCount(Number.isNaN(val) || val < 1 ? 1 : val);
              }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">Available slots</span>
            {slots.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Closed or no slots configured for this day.
              </p>
            ) : (
              <div className="grid max-h-48 grid-cols-1 gap-2 overflow-y-auto pr-1">
                {slots.map((slot) => {
                  const isSelected = selectedSlotId === slot.id;
                  return (
                    <Button
                      key={slot.id}
                      type="button"
                      variant={isSelected ? "default" : "outline"}
                      size="sm"
                      disabled={slot.isFull}
                      className={cn("justify-between")}
                      onClick={() => setSelectedSlotId(slot.id)}
                    >
                      <span>{slot.label}</span>
                      {slot.isFull ? (
                        <span className="text-sm text-muted-foreground">
                          Full
                        </span>
                      ) : null}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </InfoGrid>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => handleOpenChange(false)}
        >
          Cancel
        </Button>
        <Button
          type="button"
          disabled={!selectedSlotId || isPending}
          onClick={handleConfirm}
        >
          {isPending ? "Booking..." : "Confirm booking"}
        </Button>
      </div>
    </BaseModal>
  );
}
