import type { Metadata } from "next";
import { AuthShell } from "../_components/auth-shell";
import { ForgotPasswordForm } from "../_components/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot password · portl",
  description: "Request a reset code for your Portl society account.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot password?"
      subtitle="Enter your registered email address and we'll send you a code to reset your password."
      backHref="/login"
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
