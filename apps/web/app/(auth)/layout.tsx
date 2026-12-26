import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthLoading } from "./_components/auth-loading";
import { GuestGuard } from "./_components/guest-guard";

export const metadata: Metadata = {
  title: `${"portl"} · Account`,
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
