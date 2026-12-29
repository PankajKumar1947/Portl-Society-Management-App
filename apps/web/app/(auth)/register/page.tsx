import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "../_components/auth-shell";
import { RegisterForm } from "../_components/register-form";

export const metadata: Metadata = {
  title: "Register your society · portl",
  description: "Create your society head account to get started. on Portl.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Register your society"
      subtitle="Create your society head account to get started."
      footer={
        <div className="flex flex-wrap items-center justify-center gap-1">
          <span>Already have an account?</span>
          <Link
            href="/login"
            className="font-semibold text-ink underline underline-offset-4"
          >
            Sign in
          </Link>
        </div>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
