import type { Metadata } from "next";
import { AuthShell } from "../_components/auth-shell";
import { VerifyForm } from "../_components/verify-form";
import { illustrations } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Verify email · portl",
  description: "Verify your email address to access your Portl society account.",
};

export default async function VerifyPage({ searchParams }: PageProps<"/verify">) {
  const { email } = await searchParams;
  const emailValue = typeof email === "string" ? email : null;

  return (
    <AuthShell
      primaryImage={illustrations.noticesAndPolls}
      secondaryImages={[illustrations.brandSplash, illustrations.residentHome]}
      title="Verify your email"
      subtitle={
        <>
          <p>We&apos;ve sent a 6-digit code to</p>
          <p className="font-semibold text-ink">
            {emailValue ?? "Email address"}
          </p>
        </>
      }
      backHref="/login"
    >
      <VerifyForm email={emailValue} />
    </AuthShell>
  );
}
