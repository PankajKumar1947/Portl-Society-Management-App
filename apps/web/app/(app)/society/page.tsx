import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SocietyOverview } from "./_components/society-overview";

export const metadata: Metadata = {
  title: "My Society · portl",
  description: "View your community profile, joining code, and contact details.",
};

export default function SocietyPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="My Society"
        description="View your community profile, joining code, and contact details."
      />
      <SocietyOverview />
    </div>
  );
}
