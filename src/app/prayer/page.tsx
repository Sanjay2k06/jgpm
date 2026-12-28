import type { Metadata } from "next";
import { PrayerView } from "@/components/pages/PrayerView";

export const metadata: Metadata = {
  title: "Prayer & Schedule",
  description:
    "Join Good Part Prayer Time daily from 11:00 AM to 12:00 PM IST via Google Meet or submit a prayer request to Jesus Good Part Ministries.",
};

export default function PrayerPage() {
  return <PrayerView />;
}
