"use client";

import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterBody } from "@repo/schema";
import { useRegister } from "@repo/operations";
import { FormInput } from "@/components/form";
import { Button } from "@/components/ui/button";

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
            placeholder="Enter your first name"
            required
          />

          <FormInput
            name="lastName"
            label="Last name"
            autoComplete="family-name"
            placeholder="Enter your last name"
            required
          />
        </div>

        <FormInput
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          required
        />

        <FormInput
          name="phone"
          label="Phone number"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="Enter 10-digit number"
          required
        />

        <FormInput
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Min. 6 characters"
          required
        />

        <FormInput
          name="confirmPassword"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          required
        />

        <Button type="submit" size="lg" disabled={isPending} className="w-full">
          {isPending ? "Creating account..." : "Sign up"}
        </Button>
      </form>
    </FormProvider>
  );
}
