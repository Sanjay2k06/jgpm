import type { Metadata } from "next";
import { MINISTRY_INFO } from "@/data/ministry";
import { GalleryView } from "@/components/pages/GalleryView";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Interactive ministry gallery for ${MINISTRY_INFO.name}. Drag, scroll, and click any frame to view full screen.`,
};

export default function GalleryPage() {
  return <GalleryView />;
}
