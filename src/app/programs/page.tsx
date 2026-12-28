import type { Metadata } from "next";
import { MinistriesView } from "@/components/pages/MinistriesView";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore the programs of Jesus Good Part Ministries: Daily Good Part Prayer Time, Good Part Channel, Monthly Promise Word, and Online Community Care.",
};

export default function ProgramsPage() {
  return <MinistriesView />;
}
