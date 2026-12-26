import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthLoading } from "@/app/(auth)/_components/auth-loading";
import { OnboardingGuard } from "@/app/(auth)/_components/onboarding-guard";

export const metadata: Metadata = {
  title: `${"portl"} · ${"Set up society"}`,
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
