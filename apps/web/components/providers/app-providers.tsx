"use client";

import { AccessControlProvider, ReactQueryProvider } from "@repo/operations";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "./auth-provider";

function AccessControlGate({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? (
    <AccessControlProvider>{children}</AccessControlProvider>
  ) : (
    children
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <TooltipProvider>
        <AuthProvider>
          <AccessControlGate>{children}</AccessControlGate>
          <Toaster position="top-right" />
        </AuthProvider>
      </TooltipProvider>
    </ReactQueryProvider>
  );
}
