"use client";

import Link from "next/link";
import { AuthShell } from "@/app/(auth)/_components/auth-shell";
import { RegisterForm } from "../_components/register-form";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Register society"
      subtitle="Create a society head account to set up and manage your apartment community"
      backHref="/login"
      footer={
        <p>
          {"Already have an account?"}{" "}
          <Link
            href="/login"
            className="font-semibold text-ink underline underline-offset-4"
          >
            {"Log in"}
          </Link>
        </p>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
