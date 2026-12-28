import type { Metadata } from "next";
import { ComplaintsList } from "./_components/complaints-list";

export const metadata: Metadata = {
  title: "Complaints · portl",
  description: "Review resident complaints, assign staff, and track resolution progress.",
};

export default function ComplaintsPage() {
  return <ComplaintsList />;
}
