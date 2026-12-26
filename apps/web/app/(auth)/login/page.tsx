"use client";

import Link from "next/link";
import { AuthShell } from "@/app/(auth)/_components/auth-shell";
import { LoginForm } from "../_components/login-form";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to manage your apartment community"
      footer={
        <p>
          {"Are you a society head?"}{" "}
          <Link
            href="/register"
            className="font-semibold text-ink underline underline-offset-4"
          >
            {"Register society"}
          </Link>
        </p>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
