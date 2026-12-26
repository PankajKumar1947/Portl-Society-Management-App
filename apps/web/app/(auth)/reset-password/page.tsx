import type { Metadata } from "next";
import { AuthShell } from "../_components/auth-shell";
import { ResetPasswordForm } from "../_components/reset-password-form";
import { illustrations } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Reset password · portl",
  description:
    "Enter your verification code to set a new password for your Portl account.",
};

export default async function ResetPasswordPage({
  searchParams,
}: PageProps<"/reset-password">) {
  const { email } = await searchParams;
  const emailValue = typeof email === "string" ? email : null;

  return (
    <AuthShell
      primaryImage={illustrations.residentHome}
      secondaryImages={[illustrations.noticesAndPolls, illustrations.gateCheck]}
      title="Reset password"
      subtitle={
        <>
          <p>Enter the 6-digit code sent to</p>
          <p className="font-semibold text-ink">
            {emailValue ?? "Email address"}
          </p>
        </>
      }
      backHref="/login"
    >
      <ResetPasswordForm email={emailValue} />
    </AuthShell>
  );
}
