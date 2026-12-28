import type { Metadata } from "next";
import { ResidentsList } from "./_components/residents-list";

export const metadata: Metadata = {
  title: "Residents Directory · portl",
  description: "View and manage society residents, flat allotments, and vehicles.",
};

export default function ResidentsPage() {
  return <ResidentsList />;
}
