import type { Metadata } from "next";
import { AuthShell } from "../_components/auth-shell";
import { VerifyForm } from "../_components/verify-form";

export const metadata: Metadata = {
  title: "Verify email · portl",
  description:
    "Verify your email address to access your Portl society account.",
};

export default async function VerifyPage({
  searchParams,
}: PageProps<"/verify">) {
  const { email } = await searchParams;
  const emailValue = typeof email === "string" && email.trim() ? email : null;

  return (
    <AuthShell
      title="Verify your email"
      subtitle={
        emailValue ? (
          <>
            <p>We&apos;ve sent a 6-digit code to</p>
            <p className="font-semibold text-ink">{emailValue}</p>
          </>
        ) : (
          "Sign in again to request a verification code."
        )
      }
      backHref="/login"
    >
      {emailValue && <VerifyForm email={emailValue} />}
    </AuthShell>
  );
}
