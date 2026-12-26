"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ApiErrorResponse } from "@repo/api-client";
import { loginSchema, type LoginBody } from "@repo/schema";
import { useLogin } from "@repo/operations";
import { FormInput } from "@/components/form";
import { useAuth } from "@/components/providers/auth-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { getHomeHrefForRole } from "@/lib/acl";

export function LoginForm() {
  const router = useRouter();
  const { signIn } = useAuth();
  const { mutate: login, isPending } = useLogin();

  const methods = useForm<LoginBody>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: LoginBody) => {
    login(data, {
      onSuccess: async (res) => {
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
      },
      onError: (err) => {
        const apiError = err as unknown as ApiErrorResponse;
        const payload = apiError.data as { emailVerified?: boolean } | undefined;
        if (apiError.status === 401 && payload?.emailVerified === false) {
          router.push(`/verify?email=${encodeURIComponent(data.email)}`);
        }
      },
    });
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
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="Enter your registered email"
          required
        />

        <FormInput
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          required
        />

        <Button type="submit" size="lg" disabled={isPending} className="w-full">
          {isPending ? "Logging in..." : "Log in"}
        </Button>

        <div className="text-center">
          <Link
            href="/forgot-password"
            className={buttonVariants({ variant: "link" })}
          >
            Forgot password?
          </Link>
        </div>
      </form>
    </FormProvider>
  );
}
