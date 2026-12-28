import type { Metadata } from "next";
import { NotificationsList } from "./_components/notifications-list";

export const metadata: Metadata = {
  title: "Notifications · portl",
  description: "Stay up to date with visitor requests, approvals, and society updates.",
};

export default function NotificationsPage() {
  return <NotificationsList />;
}
