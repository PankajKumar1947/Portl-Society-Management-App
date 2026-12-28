import type { Metadata } from "next";
import { AmenitiesList } from "./_components/amenities-list";

export const metadata: Metadata = {
  title: "Amenities · portl",
  description: "Browse society facilities, check availability, and reserve time slots.",
};

export default function AmenitiesPage() {
  return <AmenitiesList />;
}
