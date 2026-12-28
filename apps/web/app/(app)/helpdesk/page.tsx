import type { Metadata } from "next";
import { HelpdeskList } from "./_components/helpdesk-list";

export const metadata: Metadata = {
  title: "Helpdesk · portl",
  description: "Track maintenance requests, assign tickets, and manage resolution timelines.",
};

export default function HelpdeskPage() {
  return <HelpdeskList />;
}
