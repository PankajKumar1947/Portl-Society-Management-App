"use client";

import { AuthShell } from "@/app/(auth)/_components/auth-shell";
import { SocietySetupForm } from "@/app/(auth)/_components/society-setup-form";

export default function SetupSocietyPage() {
  return (
    <AuthShell
      title="Set up society"
      subtitle="Enter the details of your society or apartment community to register it."
      showLogo={false}
    >
      <SocietySetupForm />
    </AuthShell>
  );
}
