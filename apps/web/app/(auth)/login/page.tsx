import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "../_components/auth-shell";
import { LoginForm } from "../_components/login-form";

export const metadata: Metadata = {
  title: "Sign in · portl",
  description:
    "Sign in to your Portl society account to manage visitors, notices, and community updates.",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to manage your society."
      footer={
        <div className="flex flex-wrap items-center justify-center gap-1">
          <span>New to Portl?</span>
          <Link
            href="/register"
            className="font-semibold text-ink underline underline-offset-4"
          >
            Register your society
          </Link>
        </div>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
