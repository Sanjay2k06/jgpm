import type { Metadata } from "next";
import { MINISTRY_INFO } from "@/data/ministry";
import { DonationView } from "@/components/pages/DonationView";

export const metadata: Metadata = {
  title: "Donation",
  description: `Support ${MINISTRY_INFO.name} in prayer, daily online fellowship, and broadcasts.`,
};

export default function DonationPage() {
  return <DonationView />;
}
