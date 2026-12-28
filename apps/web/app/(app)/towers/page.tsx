import type { Metadata } from "next";
import { TowersList } from "./_components/towers-list";

export const metadata: Metadata = {
  title: "Towers & Apartments · portl",
  description: "Manage residential blocks, floors, and flat units.",
};

export default function TowersPage() {
  return <TowersList />;
}
