"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ApiErrorResponse } from "@repo/api-client";
import { loginSchema, type LoginBody } from "@repo/schema";
import { useLogin } from "@repo/operations";
import { FormField } from "./form-field";
import { PasswordInput } from "./password-input";
import { useAuth } from "@/components/providers/auth-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getHomeHrefForRole } from "@/lib/acl";

export function LoginForm() {
  const router = useRouter();
  const { signIn } = useAuth();
  const { mutate: login, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginBody>({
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
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <FormField
        id="login-email"
        label="Email address"
        error={errors.email?.message}
      >
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="Enter your registered email"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          {...register("email")}
        />
      </FormField>

      <FormField
        id="login-password"
        label="Password"
        error={errors.password?.message}
      >
        <PasswordInput
          id="login-password"
          autoComplete="current-password"
          placeholder="Enter your password"
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={errors.password ? "login-password-error" : undefined}
          {...register("password")}
        />
      </FormField>

      <Button type="submit" size="lg" disabled={isPending} className="w-full">
        {isPending ? "Logging in..." : "Log in"}
      </Button>

      <div className="text-center">
        <Link
          href="/forgot-password"
          className={buttonVariants({ variant: "link" })}
        >
          {"Forgot password?"}
        </Link>
      </div>
    </form>
  );
}
