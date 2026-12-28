import type { Metadata } from "next";
import { DashboardView } from "./_components/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard · portl",
  description: "Overview of your society activity, metrics, and insights.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
