import type { Metadata } from "next";
import { LeaderDetailView } from "@/components/pages/LeaderDetailView";

export const metadata: Metadata = {
  title: "Sis. Katherine Philip",
  description:
    "Sis. Katherine Philip — Ministry Leader & Speaker at Jesus Good Part Ministries (Good Part Channel).",
};

export default function KatherinePhilipPage() {
  return <LeaderDetailView leaderIndex={0} />;
}
