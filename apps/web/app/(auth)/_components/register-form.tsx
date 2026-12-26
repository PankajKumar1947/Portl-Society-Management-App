"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterBody } from "@repo/schema";
import { useRegister } from "@repo/operations";
import { FormField } from "./form-field";
import { PasswordInput } from "./password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  const router = useRouter();
  const { mutate: register, isPending } = useRegister();

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterBody>({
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
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="register-first-name"
          label="First name"
          error={errors.firstName?.message}
        >
          <Input
            id="register-first-name"
            autoComplete="given-name"
            placeholder="Enter your first name"
            aria-invalid={errors.firstName ? true : undefined}
            aria-describedby={errors.firstName ? "register-first-name-error" : undefined}
            {...registerField("firstName")}
          />
        </FormField>

        <FormField
          id="register-last-name"
          label="Last name"
          error={errors.lastName?.message}
        >
          <Input
            id="register-last-name"
            autoComplete="family-name"
            placeholder="Enter your last name"
            aria-invalid={errors.lastName ? true : undefined}
            aria-describedby={errors.lastName ? "register-last-name-error" : undefined}
            {...registerField("lastName")}
          />
        </FormField>
      </div>

      <FormField
        id="register-email"
        label="Email address"
        error={errors.email?.message}
      >
        <Input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "register-email-error" : undefined}
          {...registerField("email")}
        />
      </FormField>

      <FormField
        id="register-phone"
        label="Phone number"
        error={errors.phone?.message}
      >
        <Input
          id="register-phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="Enter 10-digit number"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "register-phone-error" : undefined}
          {...registerField("phone")}
        />
      </FormField>

      <FormField
        id="register-password"
        label="Password"
        error={errors.password?.message}
      >
        <PasswordInput
          id="register-password"
          autoComplete="new-password"
          placeholder="Min. 6 characters"
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={errors.password ? "register-password-error" : undefined}
          {...registerField("password")}
        />
      </FormField>

      <FormField
        id="register-confirm-password"
        label="Confirm password"
        error={errors.confirmPassword?.message}
      >
        <PasswordInput
          id="register-confirm-password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          aria-invalid={errors.confirmPassword ? true : undefined}
          aria-describedby={
            errors.confirmPassword ? "register-confirm-password-error" : undefined
          }
          {...registerField("confirmPassword")}
        />
      </FormField>

      <Button type="submit" size="lg" disabled={isPending} className="w-full">
        {isPending ? "Creating account..." : "Sign up"}
      </Button>
    </form>
  );
}
