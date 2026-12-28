export interface NavItem {
  label: string;
  href: string;
}

export interface MinistryPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  schedule: string;
  platform: string;
  icon: "prayer" | "broadcast" | "scripture" | "community";
}

export interface MediaItem {
  id: string;
  title: string;
  category: "Prayer & Worship" | "Word & Devotionals" | "Monthly Promise" | "Special Broadcasts";
  speaker: string;
  description: string;
  scripture: string;
  platformUrl: string;
  featured?: boolean;
}

export interface Leader {
  name: string;
  role: string;
  bio: string;
}

export const MINISTRY_INFO = {
  name: "Jesus Good Part Ministries",
  shortName: "JGPM",
  channelName: "Good Part Channel",
  tagline: "Choosing the Good Part — Sitting at the Feet of Jesus",
  scripture: {
    text: "But one thing is needful: and Mary hath chosen that good part, which shall not be taken away from her.",
    reference: "Luke 10:42",
  },
  location: "Chennai, India",
  phone: "+91 9790933878",
  phoneHref: "tel:+919790933878",
  email: "jesusgoodpart@gmail.com",
  emailHref: "mailto:jesusgoodpart@gmail.com",
  facebookUrl: "https://www.facebook.com/jesusgoodpartministries/",
  youtubeUrl: "https://www.youtube.com/@Jesusgoodpartministries",
  dailyPrayerTime: "Daily • 11:00 AM – 12:00 PM IST",
  dailyPrayerPlatform: "Online via Google Meet",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Ministries", href: "/ministries" },
  { label: "Media", href: "/media" },
  { label: "Gallery", href: "/gallery" },
  { label: "Prayer & Schedule", href: "/prayer" },
  { label: "Contact", href: "/contact" },
];

export const MINISTRY_PILLARS: MinistryPillar[] = [
  {
    id: "good-part-prayer",
    title: "Good Part Prayer Time",
    subtitle: "Daily Online Fellowship",
    description:
      "A dedicated daily hour of corporate intercession, thanksgiving, and waiting on the Lord together in unity.",
    schedule: "Daily, 11:00 AM – 12:00 PM IST",
    platform: "Google Meet",
    icon: "prayer",
  },
  {
    id: "good-part-channel",
    title: "Good Part Channel",
    subtitle: "YouTube Broadcasts & Worship",
    description:
      "Streaming Christ-centered sermons, worship series, and motivational devotionals from Chennai to homes worldwide.",
    schedule: "Weekly & Special Broadcasts",
    platform: "YouTube (@Jesusgoodpartministries)",
    icon: "broadcast",
  },
  {
    id: "monthly-promise",
    title: "Monthly Promise Word",
    subtitle: "Scriptural Direction & Hope",
    description:
      "Each month opens with a prayerfully sought Word of Promise to anchor believers in faith, peace, and obedience.",
    schedule: "1st of Every Month",
    platform: "YouTube & Facebook",
    icon: "scripture",
  },
  {
    id: "facebook-community",
    title: "Online Community Care",
    subtitle: "Devotionals & Prayer Support",
    description:
      "Sharing daily encouragement, ministry updates, and personal prayer support for families and individuals.",
    schedule: "Ongoing Fellowship",
    platform: "Facebook & Direct Contact",
    icon: "community",
  },
];

export const LEADERS: Leader[] = [
  {
    name: "Sis. Katherine Philip",
    role: "Ministry Leader & Speaker",
    bio: "Leads daily prayer gatherings, shares monthly promise words, and ministers encouraging biblical messages through Good Part Channel.",
  },
  {
    name: "Siebert Philip",
    role: "Ministry Leader & Broadcast Coordinator",
    bio: "Serves alongside Sis. Katherine Philip in leading worship, prayer broadcasts, and online fellowship outreach from Chennai.",
  },
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: "monthly-promise-series",
    title: "Monthly Promise Word & Prayer",
    category: "Monthly Promise",
    speaker: "Sis. Katherine Philip",
    description:
      "Entering each new month anchored in God's promises with scripture exposition and corporate prayer.",
    scripture: "2 Corinthians 1:20",
    platformUrl: "https://www.youtube.com/@Jesusgoodpartministries",
    featured: true,
  },
  {
    id: "good-part-prayer-live",
    title: "Good Part Prayer Time",
    category: "Prayer & Worship",
    speaker: "Sis. Katherine Philip & Siebert Philip",
    description:
      "Live prayer and worship sessions focused on spiritual renewal, healing, and intercession for families and nations.",
    scripture: "Luke 10:42",
    platformUrl: "https://www.youtube.com/@Jesusgoodpartministries",
    featured: true,
  },
  {
    id: "worship-series",
    title: "Worship & Adoration Series",
    category: "Prayer & Worship",
    speaker: "Good Part Channel",
    description:
      "Reverent worship songs and soaking prayer moments designed to draw hearts closer to the presence of Jesus.",
    scripture: "Psalm 27:4",
    platformUrl: "https://www.youtube.com/@Jesusgoodpartministries",
    featured: true,
  },
  {
    id: "motivational-devotionals",
    title: "Motivational Devotionals",
    category: "Word & Devotionals",
    speaker: "Sis. Katherine Philip",
    description:
      "Short, practical biblical reflections offering strength, courage, and clarity for everyday Christian living.",
    scripture: "Joshua 1:9",
    platformUrl: "https://www.youtube.com/@Jesusgoodpartministries",
  },
  {
    id: "special-prayer-broadcasts",
    title: "Special Prayer Broadcasts",
    category: "Special Broadcasts",
    speaker: "Sis. Katherine Philip & Siebert Philip",
    description:
      "Extended seasons of fasting, intercession, and encouragement during times of need and spiritual focus.",
    scripture: "Jeremiah 33:3",
    platformUrl: "https://www.youtube.com/@Jesusgoodpartministries",
  },
  {
    id: "facebook-devotional-updates",
    title: "Daily Scripture & Ministry Updates",
    category: "Word & Devotionals",
    speaker: "Jesus Good Part Ministries",
    description:
      "Follow our Facebook page for daily encouragement, prayer reminders, and upcoming broadcast announcements.",
    scripture: "Psalm 119:105",
    platformUrl: "https://www.facebook.com/jesusgoodpartministries/",
  },
];

export const CORE_BELIEFS = [
  {
    title: "Christ at the Center",
    description:
      "Following Mary's example in Luke 10:42, we believe sitting at the feet of Jesus and hearing His Word is the one needful priority above all else.",
  },
  {
    title: "The Power of Daily Prayer",
    description:
      "We gather daily in online fellowship, trusting that earnest, united prayer brings comfort, guidance, and transformation.",
  },
  {
    title: "The Living Word of God",
    description:
      "Scripture is our foundation for every message, devotional, and monthly promise shared through Good Part Channel.",
  },
  {
    title: "Accessible Global Fellowship",
    description:
      "From our studio in Chennai, India, we use digital broadcasts and online prayer rooms to reach and care for believers everywhere.",
  },
];

export const SCHEDULE_ITEMS = [
  {
    day: "Monday – Sunday (Daily)",
    time: "11:00 AM – 12:00 PM IST",
    title: "Good Part Prayer Time",
    channel: "Google Meet",
    notes: "Open daily online prayer meeting for intercession, scripture reading, and spiritual growth.",
  },
  {
    day: "1st of Every Month",
    time: "Morning Broadcast",
    title: "Monthly Promise Word",
    channel: "YouTube & Facebook",
    notes: "Special message and prayer releasing the scriptural promise for the new month.",
  },
  {
    day: "Weekly",
    time: "Scheduled Livestreams",
    title: "Word & Worship Series",
    channel: "Good Part Channel (YouTube)",
    notes: "Christian messages, worship sessions, and motivational devotionals.",
  },
];
