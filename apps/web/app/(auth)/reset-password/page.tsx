import type { Metadata } from "next";
import { AuthShell } from "../_components/auth-shell";
import { ResetPasswordForm } from "../_components/reset-password-form";

export const metadata: Metadata = {
  title: "Reset password · portl",
  description:
    "Enter your verification code to set a new password for your Portl account.",
};

export default async function ResetPasswordPage({
  searchParams,
}: PageProps<"/reset-password">) {
  const { email } = await searchParams;
  const emailValue = typeof email === "string" && email.trim() ? email : null;

  return (
    <AuthShell
      title="Reset password"
      subtitle={
        emailValue ? (
          <>
            <p>Enter the 6-digit code sent to</p>
            <p className="font-semibold text-ink">{emailValue}</p>
          </>
        ) : (
          "Request a reset code using your registered email address."
        )
      }
      backHref={emailValue ? "/login" : "/forgot-password"}
      backLabel={emailValue ? undefined : "Request reset code"}
    >
      {emailValue && <ResetPasswordForm email={emailValue} />}
    </AuthShell>
  );
}
