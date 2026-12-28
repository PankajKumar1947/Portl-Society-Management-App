"use client";

import Link from "next/link";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { EyeIcon, Trash2Icon } from "lucide-react";
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_PRIORITIES,
  COMPLAINT_STATUSES,
  type ComplaintCategory,
  type ComplaintData,
  type ComplaintPriority,
  type ComplaintStatus,
} from "@repo/schema";
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DataTableFeatures } from "@/lib/data-table-features";
import { formatDate } from "@/lib/format";

const columnHelper = createColumnHelper<DataTableFeatures, ComplaintData>();

export const COMPLAINT_CATEGORY_LABELS: Record<ComplaintCategory, string> = {
  NOISY_NEIGHBOR: "Noisy Neighbor",
  SECURITY: "Security",
  HOUSEKEEPING: "Housekeeping",
  BUILDER_DEFECT: "Builder Defect",
  OTHER: "Other",
};

export const COMPLAINT_STATUS_LABELS: Record<ComplaintStatus, string> = {
  PENDING: "Pending",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
  REJECTED: "Rejected",
};

export const COMPLAINT_PRIORITY_LABELS: Record<ComplaintPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const COMPLAINT_CATEGORY_OPTIONS = COMPLAINT_CATEGORIES.map((c) => ({
  label: COMPLAINT_CATEGORY_LABELS[c],
  value: c,
}));

export const COMPLAINT_STATUS_OPTIONS = COMPLAINT_STATUSES.map((s) => ({
  label: COMPLAINT_STATUS_LABELS[s],
  value: s,
}));

export const COMPLAINT_PRIORITY_OPTIONS = COMPLAINT_PRIORITIES.map((p) => ({
  label: COMPLAINT_PRIORITY_LABELS[p],
  value: p,
}));

export function getComplaintStatusBadgeVariant(
  status: ComplaintStatus,
): "default" | "secondary" | "outline" | "destructive" {
  if (status === "RESOLVED") return "default";
  if (status === "IN_PROGRESS") return "secondary";
  if (status === "REJECTED") return "destructive";
  return "outline";
}

export function getComplaintPriorityBadgeVariant(
  priority: ComplaintPriority,
): "default" | "secondary" | "outline" | "destructive" {
  if (priority === "high") return "destructive";
  if (priority === "medium") return "secondary";
  return "outline";
}

export function getComplaintsColumns({
  canDelete,
  onDelete,
}: {
  canDelete: boolean;
  onDelete: (complaint: ComplaintData) => void;
}): ColumnDef<DataTableFeatures, ComplaintData, unknown>[] {
  return [
    columnHelper.accessor("subject", {
      enableColumnFilter: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Subject" />
      ),
      cell: ({ row, getValue }) => (
        <Link
          href={`/complaints/${row.original.complaintId}`}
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
        <Badge variant="outline">{COMPLAINT_CATEGORY_LABELS[getValue()]}</Badge>
      ),
      meta: {
        label: "Category",
        variant: "select",
        options: COMPLAINT_CATEGORY_OPTIONS,
      },
    }),
    columnHelper.accessor("priority", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Priority" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        return (
          <Badge variant={getComplaintPriorityBadgeVariant(value)}>
            {COMPLAINT_PRIORITY_LABELS[value]}
          </Badge>
        );
      },
      meta: {
        label: "Priority",
        variant: "select",
        options: COMPLAINT_PRIORITY_OPTIONS,
      },
    }),
    columnHelper.accessor("status", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} label="Status" />
      ),
      cell: ({ getValue }) => {
        const value = getValue();
        return (
          <Badge variant={getComplaintStatusBadgeVariant(value)}>
            {COMPLAINT_STATUS_LABELS[value]}
          </Badge>
        );
      },
      meta: {
        label: "Status",
        variant: "select",
        options: COMPLAINT_STATUS_OPTIONS,
      },
    }),
    columnHelper.accessor(
      (row) =>
        row.reportedByUser
          ? `${row.reportedByUser.firstName ?? ""} ${row.reportedByUser.lastName ?? ""}`.trim() ||
            row.reportedByUser.email
          : row.reportedBy,
      {
        id: "reportedBy",
        enableColumnFilter: false,
        header: ({ column }) => (
          <DataTableColumnHeader column={column} label="Reported By" />
        ),
      },
    ),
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
        const complaint = row.original;
        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              nativeButton={false}
              aria-label={`View ${complaint.subject}`}
              render={<Link href={`/complaints/${complaint.complaintId}`} />}
            >
              <EyeIcon className="size-4" />
            </Button>
            {canDelete ? (
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Delete ${complaint.subject}`}
                onClick={() => onDelete(complaint)}
              >
                <Trash2Icon className="size-4 text-destructive" />
              </Button>
            ) : null}
          </div>
        );
      },
    }),
  ] as ColumnDef<DataTableFeatures, ComplaintData, unknown>[];
}
