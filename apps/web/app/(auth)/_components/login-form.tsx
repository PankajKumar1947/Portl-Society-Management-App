"use client";

import { useState } from "react";
import { LockKeyhole, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ApiErrorResponse } from "@repo/api-client";
import {
  loginSchema,
  type DemoRole,
  type LoginBody,
  type LoginData,
} from "@repo/schema";
import { useDemoLogin, useLogin } from "@repo/operations";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/form";
import { useAuth } from "@/components/providers/auth-provider";
import { AuthSubmit } from "./auth-submit";
import { getHomeHrefForRole } from "@/lib/acl";

const DEMO_ROLE_OPTIONS: { role: DemoRole; label: string }[] = [
  { role: "ADMIN", label: "Admin" },
  { role: "GUARD", label: "Guard" },
  { role: "RESIDENTS", label: "Resident" },
];

const SHOW_DEMO_LOGIN = process.env.NEXT_PUBLIC_ENABLE_DEMO_LOGIN !== "false";

export function LoginForm() {
  const router = useRouter();
  const { signIn } = useAuth();
  const { mutate: login, isPending } = useLogin();
  const { mutate: demoLogin, isPending: isDemoPending } = useDemoLogin();
  const [activeDemoRole, setActiveDemoRole] = useState<DemoRole | null>(null);

  const methods = useForm<LoginBody>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleAuthSuccess = async (res: LoginData) => {
    const profile = await signIn(
      res.accessToken,
      res.refreshToken,
      res.isSocietyCreated,
    );
    if (!profile) return;
    router.replace(
      res.isSocietyCreated
        ? getHomeHrefForRole(profile.role)
        : "/onboarding/setup-society",
    );
  };

  const onSubmit = (data: LoginBody) => {
    login(data, {
      onSuccess: handleAuthSuccess,
      onError: (err) => {
        const apiError = err as unknown as ApiErrorResponse;
        const payload = apiError.data as
          { emailVerified?: boolean } | undefined;
        if (apiError.status === 401 && payload?.emailVerified === false) {
          router.push(`/verify?email=${encodeURIComponent(data.email)}`);
        }
      },
    });
  };

  const handleDemoLogin = (role: DemoRole) => {
    setActiveDemoRole(role);
    demoLogin(
      { role },
      {
        onSuccess: handleAuthSuccess,
        onSettled: () => setActiveDemoRole(null),
      },
    );
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <FormInput
          name="email"
          startIcon={<Mail />}
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />

        <FormInput
          name="password"
          startIcon={<LockKeyhole />}
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          required
        />

        <Link
          href="/forgot-password"
          className="-mt-1 self-end text-sm font-semibold underline-offset-4 hover:underline"
        >
          Forgot password?
        </Link>

        <AuthSubmit pending={isPending} pendingLabel="Signing in…">
          Sign in
        </AuthSubmit>

        {SHOW_DEMO_LOGIN && (
          <div className="mt-2 border-t pt-4">
            <p className="text-muted-foreground mb-2.5 text-center text-xs font-medium uppercase tracking-wider">
              Quick Demo Login
            </p>
            <div className="grid grid-cols-3 gap-2">
              {DEMO_ROLE_OPTIONS.map(({ role, label }) => (
                <Button
                  key={role}
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isPending || isDemoPending}
                  onClick={() => handleDemoLogin(role)}
                >
                  {activeDemoRole === role ? "Signing in…" : label}
                </Button>
              ))}
            </div>
          </div>
        )}
      </form>
    </FormProvider>
  );
}
