import type { Metadata } from "next";
import { MINISTRY_INFO } from "@/data/ministry";
import { ContactView } from "@/components/pages/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: `Connect with ${MINISTRY_INFO.name} in ${MINISTRY_INFO.location}. Call ${MINISTRY_INFO.phone}, email ${MINISTRY_INFO.email}, or follow us on Facebook and YouTube.`,
};

export default function ContactPage() {
  return <ContactView />;
}
