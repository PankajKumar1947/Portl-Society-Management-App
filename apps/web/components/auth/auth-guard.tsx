"use client";

import { redirect } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { authContent } from "@/content/app";
import { useAuth } from "@/components/providers/auth-provider";

type AuthGuardProps = {
  children: React.ReactNode;
  requireSociety?: boolean;
};

export function AuthGuard({ children, requireSociety = false }: AuthGuardProps) {
  const { isAuthenticated, isLoading, isSocietyCreated } = useAuth();

  if (isLoading) {
    return (
      <div
        role="status"
        aria-label={authContent.loading}
        className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-6"
      >
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-5 w-96 max-w-full" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    redirect("/login");
  }

  if (requireSociety && !isSocietyCreated) {
    redirect("/onboarding/setup-society");
  }

  return children;
}
