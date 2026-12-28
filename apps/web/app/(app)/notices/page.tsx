import type { Metadata } from "next";
import { NoticesList } from "./_components/notices-list";

export const metadata: Metadata = {
  title: "Notices · portl",
  description: "Create, publish, and manage society announcements for residents and guards.",
};

export default function NoticesPage() {
  return <NoticesList />;
}
