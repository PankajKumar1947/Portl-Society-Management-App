"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  useGetMyAmenityBookings,
  useUpdateAmenityBookingStatus,
} from "@repo/operations";
import type { AmenityBookingData } from "@repo/schema";
import { ConfirmModal } from "@/components/confirm-modal";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { PageShell } from "@/components/page-shell";
import { useDataTable } from "@/hooks/use-data-table";
import { BookingDetailDialog } from "./booking-detail-dialog";
import { getBookingsColumns } from "./bookings-columns";

export function BookingsList() {
  const [selectedBooking, setSelectedBooking] =
    React.useState<AmenityBookingData | null>(null);
  const [cancellingBooking, setCancellingBooking] =
    React.useState<AmenityBookingData | null>(null);

  const {
    data: bookings,
    isLoading,
    error,
    refetch,
  } = useGetMyAmenityBookings();

  const { mutate: updateBookingStatus, isPending: isCancelling } =
    useUpdateAmenityBookingStatus(cancellingBooking?.bookingId ?? "");

  const columns = React.useMemo(
    () =>
      getBookingsColumns({
        onView: setSelectedBooking,
        onCancel: setCancellingBooking,
      }),
    [],
  );

  const { table } = useDataTable({
    data: bookings,
    columns,
    getRowId: (row) => row.bookingId,
    enableGlobalFilter: true,
    isFetching: isLoading,
    error,
    onRetry: () => {
      void refetch();
    },
    initialState: {
      pagination: { pageIndex: 0, pageSize: 10 },
    },
  });

  const handleConfirmCancel = () => {
    if (!cancellingBooking) return;
    updateBookingStatus(
      { status: "CANCELLED" },
      {
        onSuccess: () => {
          toast.success("Booking cancelled.");
          setCancellingBooking(null);
        },
      },
    );
  };

  return (
    <PageShell
      title="My Bookings"
      description="View upcoming, past, and cancelled amenity reservations."
    >
      <DataTable table={table} aria-label="Amenity bookings">
        <DataTableToolbar
          table={table}
          globalFilterPlaceholder="Search bookings..."
        />
      </DataTable>

      <BookingDetailDialog
        booking={selectedBooking}
        onOpenChange={(open) => {
          if (!open) setSelectedBooking(null);
        }}
        onCancel={setCancellingBooking}
      />

      <ConfirmModal
        open={cancellingBooking !== null}
        onOpenChange={(open) => {
          if (!open) setCancellingBooking(null);
        }}
        title="Cancel booking"
        description={`Are you sure you want to cancel your booking for "${cancellingBooking?.amenity?.name ?? "this amenity"}"?`}
        confirmLabel={isCancelling ? "Cancelling..." : "Cancel booking"}
        cancelLabel="Keep booking"
        isPending={isCancelling}
        onConfirm={handleConfirmCancel}
      />
    </PageShell>
  );
}
