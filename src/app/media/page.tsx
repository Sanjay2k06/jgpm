import type { Metadata } from "next";
import { MINISTRY_INFO } from "@/data/ministry";
import { MediaView } from "@/components/pages/MediaView";

export const metadata: Metadata = {
  title: "Media & Messages",
  description: `Watch Christian messages, worship series, monthly promise words, and live prayer sessions from ${MINISTRY_INFO.channelName} (${MINISTRY_INFO.name}).`,
};

export default function MediaPage() {
  return <MediaView />;
}
