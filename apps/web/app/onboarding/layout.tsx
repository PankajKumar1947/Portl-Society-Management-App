import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthLoading } from "@/components/auth/auth-loading";
import { OnboardingGuard } from "./_components/onboarding-guard";

export const metadata: Metadata = {
  title: "Set up society · portl",
  description:
    "Register your society or apartment community and get your joining code on Portl.",
};

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<AuthLoading />}>
      <OnboardingGuard>{children}</OnboardingGuard>
    </Suspense>
  );
}
