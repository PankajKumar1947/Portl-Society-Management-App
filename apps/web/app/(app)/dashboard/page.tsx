import { AuthGuard } from "@/components/auth/auth-guard";
import { SessionOverview } from "./_components/session-overview";

export const instant = false;

export default function DashboardPage() {
  return (
    <AuthGuard requireSociety>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-6">
        <div className="flex flex-col gap-2">
          <h1 className="font-heading text-3xl font-bold text-ink">
            {"Your workspace is ready"}
          </h1>
          <p className="text-base text-muted-foreground">
            {"Session persistence, automatic token refresh, access control, and notifications are connected."}
          </p>
        </div>
        <SessionOverview />
      </main>
    </AuthGuard>
  );
}
