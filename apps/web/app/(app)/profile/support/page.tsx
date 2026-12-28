import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProfileSupport } from "../_components/profile-support";

export const metadata: Metadata = {
  title: "Support · portl",
  description: "Get help from your society management office or reach Portl support.",
};

export default function SupportPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Support"
        description="Get help from your society management office or reach Portl support."
      />
      <ProfileSupport />
    </div>
  );
}
