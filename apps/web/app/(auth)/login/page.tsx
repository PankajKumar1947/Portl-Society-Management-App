import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "../_components/auth-shell";
import { LoginForm } from "../_components/login-form";
import { illustrations } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Log in · portl",
  description:
    "Log in to your Portl society account to manage visitors, notices, and community updates.",
};

export default function LoginPage() {
  return (
    <AuthShell
      primaryImage={illustrations.residentHome}
      secondaryImages={[illustrations.gateCheck, illustrations.noticesAndPolls]}
      title="Welcome back"
      subtitle="Log in to manage your apartment community"
      footer={
        <div className="flex flex-wrap items-center justify-center gap-1">
          <span>Are you a society head?</span>
          <Link
            href="/register"
            className="font-semibold text-ink underline underline-offset-4"
          >
            Register society
          </Link>
        </div>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
