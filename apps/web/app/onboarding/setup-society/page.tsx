import type { Metadata } from "next";
import { SocietySetupForm } from "../_components/society-setup-form";

export const metadata: Metadata = {
  title: "Set up society · portl",
  description:
    "Register your society or apartment community and get your joining code on Portl.",
};

export default function SetupSocietyPage() {
  return <SocietySetupForm />;
}
