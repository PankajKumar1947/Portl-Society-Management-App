"use client";

import Link from "next/link";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { format } from "date-fns";
import { EyeIcon, XCircleIcon } from "lucide-react";
import { BOOKING_STATUSES, type AmenityBookingData } from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";

const columnHelper = createColumnHelper<
  DataTableFeatures,
  AmenityBookingData
>();

const STATUS_OPTIONS = BOOKING_STATUSES.map((s) => ({
  label: s,
  value: s,
}));

function getStatusBadgeVariant(
  status: string,
): "default" | "secondary" | "outline" {
  if (status === "CONFIRMED") return "default";
  if (status === "PENDING") return "secondary";
  return "outline";
}

export function getBookingsColumns({
  onView,
  onCancel,
}: {
  onView: (booking: AmenityBookingData) => void;
  onCancel: (booking: AmenityBookingData) => void;
}): ColumnDef<DataTableFeatures, AmenityBookingData, unknown>[] {
  return [
    columnHelper.accessor((row) => row.amenity?.name ?? "Amenity", {
      id: "amenityName",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Amenity" />
      ),
      cell: ({ row, getValue }) => (
        <Link
          href={`/amenities/${row.original.amenityId}`}
          className="font-medium text-foreground hover:underline"
        >
          {getValue()}
        </Link>
      ),
    }),
    columnHelper.accessor(
      (row) => {
        const start = new Date(row.startTime);
        const end = new Date(row.endTime);
        return `${format(start, "PP")} · ${format(start, "p")} – ${format(end, "p")}`;
      },
      {
        id: "schedule",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Date & Time" />
        ),
      },
    ),
    columnHelper.accessor("attendeesCount", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Attendees" />
      ),
      cell: ({ getValue }) => String(getValue()),
    }),
    columnHelper.accessor("status", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Status" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        return <Badge variant={getStatusBadgeVariant(value)}>{value}</Badge>;
      },
      meta: {
        label: "Status",
        variant: "select",
        options: STATUS_OPTIONS,
      },
    }),
    columnHelper.accessor("paymentStatus", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Payment" />
      ),
      cell: ({ getValue }) => <Badge variant="outline">{getValue()}</Badge>,
    }),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => {
        const booking = row.original;
        const canCancel =
          booking.status === "CONFIRMED" || booking.status === "PENDING";

        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="View booking"
              onClick={() => onView(booking)}
            >
              <EyeIcon className="size-4" />
            </Button>
            {canCancel ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Cancel booking"
                onClick={() => onCancel(booking)}
              >
                <XCircleIcon className="size-4 text-destructive" />
              </Button>
            ) : null}
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, AmenityBookingData, unknown>[];
}
