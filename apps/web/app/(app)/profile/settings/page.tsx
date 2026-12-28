import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProfileSettings } from "../_components/profile-settings";

export const metadata: Metadata = {
  title: "Settings · portl",
  description: "Manage your account security and active session.",
};

export default function ProfileSettingsPage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <PageHeader
        title="Settings"
        description="Manage your account security and active session."
      />
      <ProfileSettings />
    </div>
  );
}
