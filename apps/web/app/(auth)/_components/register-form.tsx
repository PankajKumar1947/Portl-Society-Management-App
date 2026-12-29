"use client";

import { LockKeyhole, Mail, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterBody } from "@repo/schema";
import { useRegister } from "@repo/operations";
import { FormInput } from "@/components/form";
import { AuthSubmit } from "./auth-submit";

export function RegisterForm() {
  const router = useRouter();
  const { mutate: register, isPending } = useRegister();

  const methods = useForm<RegisterBody>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: RegisterBody) => {
    register(data, {
      onSuccess: (res) => {
        router.push(`/verify?email=${encodeURIComponent(res.email)}`);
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
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            name="firstName"
            label="First name"
            autoComplete="given-name"
            placeholder="First name"
            required
          />

          <FormInput
            name="lastName"
            label="Last name"
            autoComplete="family-name"
            placeholder="Last name"
            required
          />
        </div>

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
          name="phone"
          startIcon={<Phone />}
          label="Phone number"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="Enter 10-digit number"
          required
        />

        <FormInput
          name="password"
          startIcon={<LockKeyhole />}
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Min. 6 characters"
          required
        />

        <FormInput
          name="confirmPassword"
          startIcon={<LockKeyhole />}
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          required
        />

        <AuthSubmit pending={isPending} pendingLabel="Creating account...">
          Create account
        </AuthSubmit>
      </form>
    </FormProvider>
  );
}
