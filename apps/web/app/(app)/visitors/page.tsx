import type { Metadata } from "next";
import { VisitorsList } from "./_components/visitors-list";

export const metadata: Metadata = {
  title: "Visitors & Gate Passes · portl",
  description: "Pre-approve guests, manage entry requests, and track gate activity.",
};

export default function VisitorsPage() {
  return <VisitorsList />;
}
