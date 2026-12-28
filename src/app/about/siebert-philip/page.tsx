import type { Metadata } from "next";
import { LeaderDetailView } from "@/components/pages/LeaderDetailView";

export const metadata: Metadata = {
  title: "Siebert Philip",
  description:
    "Siebert Philip — Ministry Leader & Broadcast Coordinator at Jesus Good Part Ministries (Good Part Channel).",
};

export default function SiebertPhilipPage() {
  return <LeaderDetailView leaderIndex={1} />;
}
