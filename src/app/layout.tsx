import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SplashTransition } from "@/components/SplashTransition";
import { LanguageProvider } from "@/context/LanguageContext";
import { MINISTRY_INFO } from "@/data/ministry";

export const metadata: Metadata = {
  metadataBase: new URL("https://jgpm-wheat.vercel.app"),
  title: {
    default: `${MINISTRY_INFO.name} | ${MINISTRY_INFO.channelName}`,
    template: `%s | ${MINISTRY_INFO.name}`,
  },
  description:
    "Jesus Good Part Ministries (Good Part Channel) is a Christ-centered Christian church and online ministry based in Chennai, India — hosting daily prayer fellowship, worship broadcasts, monthly promise words, and biblical teachings.",
  keywords: [
    "Jesus Good Part Ministries",
    "Jesus Good Part",
    "Good Part Channel",
    "JGPM",
    "church near me",
    "Christian ministry near me",
    "churches in Chennai",
    "Christian fellowship Chennai",
    "daily online prayer meeting India",
    "Sis. Katherine Philip",
    "Siebert Philip",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://jgpm-wheat.vercel.app",
    siteName: MINISTRY_INFO.name,
    title: `${MINISTRY_INFO.name} | ${MINISTRY_INFO.channelName}`,
    description:
      "Christ-centered Christian ministry in Chennai, India. Daily prayer fellowship (11:00 AM – 12:00 PM IST), worship, and monthly promise words.",
    images: [
      {
        url: "/images/splash-hero.jpg",
        width: 1200,
        height: 630,
        alt: MINISTRY_INFO.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${MINISTRY_INFO.name} | ${MINISTRY_INFO.channelName}`,
    description:
      "Daily prayer fellowship, Christ-centered worship, and monthly promise words from Chennai, India.",
    images: ["/images/splash-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.jpg?v=2", type: "image/jpeg" }],
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Church", "Organization"],
  name: MINISTRY_INFO.name,
  alternateName: ["Jesus Good Part", "JGPM", MINISTRY_INFO.channelName],
  url: "https://jgpm-wheat.vercel.app",
  logo: "https://jgpm-wheat.vercel.app/favicon.jpg",
  image: "https://jgpm-wheat.vercel.app/images/splash-hero.jpg",
  description:
    "Online Christian ministry and prayer fellowship based in Chennai, India, led by Sis. Katherine Philip and Siebert Philip.",
  telephone: "+91-9790933878",
  email: MINISTRY_INFO.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  areaServed: ["Chennai", "Tamil Nadu", "India", "Worldwide"],
  sameAs: [MINISTRY_INFO.youtubeUrl, MINISTRY_INFO.facebookUrl],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "12:00",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="bloom-field-gradient min-h-full flex flex-col text-[var(--foreground)] overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
