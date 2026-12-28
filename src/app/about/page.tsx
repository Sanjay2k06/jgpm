import type { Metadata } from "next";
import { AboutView } from "@/components/pages/AboutView";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Jesus Good Part Ministries (Good Part Channel), our Luke 10:42 foundation, core beliefs, and ministry leadership in Chennai, India.",
};

export default function AboutPage() {
  return <AboutView />;
}
