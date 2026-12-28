import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { NotificationsList } from "./_components/notifications-list";

export const metadata: Metadata = {
  title: "Notifications · portl",
  description: "Stay up to date with visitor requests, approvals, and society updates.",
};

export default function NotificationsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Notifications"
        description="Stay up to date with visitor requests, approvals, and society updates."
      />
      <NotificationsList />
    </div>
  );
}
