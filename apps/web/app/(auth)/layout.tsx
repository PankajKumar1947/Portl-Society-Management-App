import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthLoading } from "@/components/auth/auth-loading";
import { GuestGuard } from "./_components/guest-guard";

export const metadata: Metadata = {
  title: "Account · portl",
  description: "Sign in or create a Portl account for your society.",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<AuthLoading />}>
      <GuestGuard>{children}</GuestGuard>
    </Suspense>
  );
}
