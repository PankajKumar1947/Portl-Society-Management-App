import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProfileView } from "./_components/profile-view";

export const metadata: Metadata = {
  title: "Profile · portl",
  description: "View and update your personal account details.",
};

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Profile"
        description="View and update your personal account details."
      />
      <ProfileView />
    </div>
  );
}
