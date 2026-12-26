import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "../_components/auth-shell";
import { RegisterForm } from "../_components/register-form";
import { illustrations } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Register society · portl",
  description:
    "Create a society head account to set up and manage your apartment community on Portl.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      primaryImage={illustrations.brandSplash}
      secondaryImages={[illustrations.residentHome, illustrations.noticesAndPolls]}
      title="Register society"
      subtitle="Create a society head account to set up and manage your apartment community"
      backHref="/login"
      footer={
        <div className="flex flex-wrap items-center justify-center gap-1">
          <span>Already have an account?</span>
          <Link
            href="/login"
            className="font-semibold text-ink underline underline-offset-4"
          >
            Log in
          </Link>
        </div>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
