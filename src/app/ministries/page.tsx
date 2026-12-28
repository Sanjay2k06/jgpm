import type { Metadata } from "next";
import { MinistriesView } from "@/components/pages/MinistriesView";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "Explore the ministries of Jesus Good Part Ministries: Daily Good Part Prayer Time, Good Part Channel on YouTube, Monthly Promise Word, and Online Community Care.",
};

export default function MinistriesPage() {
  return <MinistriesView />;
}
