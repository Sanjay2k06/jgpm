import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SplashTransition } from "@/components/SplashTransition";
import { LanguageProvider } from "@/context/LanguageContext";
import { MINISTRY_INFO } from "@/data/ministry";

export const metadata: Metadata = {
  title: {
    default: `${MINISTRY_INFO.name} | ${MINISTRY_INFO.channelName}`,
    template: `%s | ${MINISTRY_INFO.name}`,
  },
  description:
    "Jesus Good Part Ministries (Good Part Channel) is an online Christian ministry based in Chennai, India, sharing daily prayer fellowship, worship series, monthly promise words, and biblical messages.",
  icons: {
    icon: [{ url: "/favicon.jpg?v=2", type: "image/jpeg" }],
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="bloom-field-gradient min-h-full flex flex-col text-[var(--foreground)] overflow-x-clip">
        <LanguageProvider>
          <SplashTransition>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </SplashTransition>
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  );
}
