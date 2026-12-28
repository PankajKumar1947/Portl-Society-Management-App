import type { Metadata } from "next";
import { GuardsList } from "./_components/guards-list";

export const metadata: Metadata = {
  title: "Security Guards · portl",
  description: "Manage gate personnel, shift schedules, and police verification.",
};

export default function GuardsPage() {
  return <GuardsList />;
}
