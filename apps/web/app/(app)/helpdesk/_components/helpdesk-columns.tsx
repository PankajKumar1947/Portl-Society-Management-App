"use client";

import Link from "next/link";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { CheckCircle2Icon, EyeIcon, Trash2Icon } from "lucide-react";
import {
  CATEGORY_OPTIONS,
  TICKET_CATEGORY_LABEL,
  TICKET_STATUSES,
  TICKET_STATUS_LABEL,
  type HelpdeskTicketData,
  type TicketStatus,
} from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";
import { formatDate } from "@/lib/format";

const columnHelper = createColumnHelper<DataTableFeatures, HelpdeskTicketData>();

const STATUS_FILTER_VALUES = TICKET_STATUSES.map((status) => ({
  label: TICKET_STATUS_LABEL[status],
  value: status,
}));

function getStatusBadgeVariant(
  status: TicketStatus,
): "default" | "secondary" | "outline" | "destructive" {
  if (status === "RESOLVED") return "default";
  if (status === "IN_PROGRESS") return "secondary";
  if (status === "REJECTED") return "destructive";
  return "outline";
}

export function getHelpdeskColumns({
  canUpdate,
  canDelete,
  onResolve,
  onDelete,
}: {
  canUpdate: boolean;
  canDelete: boolean;
  onResolve: (ticket: HelpdeskTicketData) => void;
  onDelete: (ticket: HelpdeskTicketData) => void;
}): ColumnDef<DataTableFeatures, HelpdeskTicketData, unknown>[] {
  return [
    columnHelper.accessor("subject", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Subject" />
      ),
      cell: ({ row, getValue }) => (
        <Link
          href={`/helpdesk/${row.original.ticketId}`}
          className="font-medium text-foreground hover:underline"
        >
          {getValue()}
        </Link>
      ),
    }),
    columnHelper.accessor("category", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Category" />
      ),
      cell: ({ getValue }) => (
        <Badge variant="outline">{TICKET_CATEGORY_LABEL[getValue()]}</Badge>
      ),
      meta: {
        label: "Category",
        variant: "select",
        options: [...CATEGORY_OPTIONS],
      },
    }),
    columnHelper.accessor("status", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Status" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        return (
          <Badge variant={getStatusBadgeVariant(value)}>
            {TICKET_STATUS_LABEL[value]}
          </Badge>
        );
      },
      meta: {
        label: "Status",
        variant: "select",
        options: STATUS_FILTER_VALUES,
      },
    }),
    columnHelper.accessor("reportedBy", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Reported By" />
      ),
    }),
    columnHelper.accessor((row) => row.createdAt ?? "", {
      id: "createdAt",
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Created" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        return value ? formatDate(value, { month: "short" }) : "—";
      },
    }),
    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      header: () => <div className="text-center">Actions</div>,
      cell: ({ row }) => {
        const ticket = row.original;
        const canResolve =
          canUpdate &&
          ticket.status !== "RESOLVED" &&
          ticket.status !== "REJECTED";
        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              nativeButton={false}
              aria-label={`View ${ticket.subject}`}
              render={<Link href={`/helpdesk/${ticket.ticketId}`} />}
            >
              <EyeIcon className="size-4" />
            </Button>
            {canResolve ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Resolve ${ticket.subject}`}
                onClick={() => onResolve(ticket)}
              >
                <CheckCircle2Icon className="size-4 text-primary" />
              </Button>
            ) : null}
            {canDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Delete ${ticket.subject}`}
                onClick={() => onDelete(ticket)}
              >
                <Trash2Icon className="size-4 text-destructive" />
              </Button>
            ) : null}
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, HelpdeskTicketData, unknown>[];
}
