export type Language = "en" | "ta" | "hi";

export interface TranslationBundle {
  ministry: {
    name: string;
    shortName: string;
    channelName: string;
    location: string;
    scriptureText: string;
    scriptureRef: string;
    dailyPrayerTime: string;
    dailyPrayerPlatform: string;
  };
  nav: {
    home: string;
    about: string;
    programs: string;
    contact: string;
    donation: string;
    prayerRequest: string;
    ministries: string;
    media: string;
    gallery: string;
    prayer: string;
    joinPrayer: string;
    joinPrayerMobile: string;
  };
  donation: {
    eyebrow: string;
    title: string;
    desc: string;
    cardTitle: string;
    cardDesc: string;
    scripture: string;
    scriptureRef: string;
    waysTitle: string;
    ways: Array<{ title: string; detail: string }>;
    contactBtn: string;
  };
  splash: Record<
    | "/"
    | "/about"
    | "/about/katherine-philip"
    | "/about/siebert-philip"
    | "/programs"
    | "/ministries"
    | "/media"
    | "/gallery"
    | "/donation"
    | "/prayer"
    | "/contact",
    { eyebrow: string; title: string; subtitle: string }
  >;
  home: {
    heroDesc: string;
    joinPrayerBtn: string;
    exploreMessagesBtn: string;
    scriptureCardEyebrow: string;
    prayerCardTitle: string;
    quickDailyLabel: string;
    quickDailyValue: string;
    quickBaseLabel: string;
    quickBaseValue: string;
    quickPhoneLabel: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutDesc: string;
    aboutBodyPrefix: string;
    aboutBodySuffix: string;
    aboutBtn: string;
    leaderBadge: string;
    whatWeDoEyebrow: string;
    whatWeDoTitle: string;
    whatWeDoDesc: string;
    viewAllPrograms: string;
    mediaEyebrow: string;
    mediaTitle: string;
    mediaDesc: string;
    watchYoutube: string;
    browseMediaBtn: string;
    visitChannelBtn: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaDesc: string;
    submitPrayerBtn: string;
    followFbBtn: string;
  };
  about: {
    eyebrow: string;
    title: string;
    desc: string;
    storyHeading: string;
    storyP1: string;
    storyP2: string;
    servingBadge: string;
    anchorLabel: string;
    beliefsEyebrow: string;
    beliefsTitle: string;
    leadersEyebrow: string;
    leadersTitle: string;
    leadersDesc: string;
    joinFellowshipBtn: string;
  };
  ministries: {
    eyebrow: string;
    title: string;
    desc: string;
    platformLabel: string;
    connectLink: string;
    outreachEyebrow: string;
    outreachTitle: string;
    outreachDesc: string;
    youtubeBtn: string;
    facebookBtn: string;
  };
  media: {
    eyebrow: string;
    title: string;
    desc: string;
    categories: {
      all: string;
      prayerWorship: string;
      wordDevotionals: string;
      monthlyPromise: string;
      specialBroadcasts: string;
    };
    watchChannel: string;
    viewFacebook: string;
    bannerEyebrow: string;
    bannerTitle: string;
    bannerDesc: string;
    youtubeBtn: string;
    facebookBtn: string;
  };
  gallery: {
    hint: string;
    photos: Array<{ title: string; caption: string }>;
  };
  prayer: {
    eyebrow: string;
    title: string;
    desc: string;
    dailyBadge: string;
    dailyDesc: string;
    requestLinkLabel: string;
    scheduleHeading: string;
    scheduleSub: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    focusLabel: string;
    focusOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    preparedTitle: string;
    preparedDesc: string;
    sendEmailBtn: string;
    callBtn: string;
    anotherBtn: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    desc: string;
    directHeading: string;
    phoneLabel: string;
    emailLabel: string;
    locationLabel: string;
    hoursLabel: string;
    followHeading: string;
    followDesc: string;
    fbLabel: string;
    ytLabel: string;
    visitLabel: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    subjectLabel: string;
    defaultSubject: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    readyTitle: string;
    readyDesc: string;
    openEmailBtn: string;
    editBtn: string;
  };
  footer: {
    navHeading: string;
    fellowshipHeading: string;
    prayerTitle: string;
    contactHeading: string;
    rights: string;
    rootedIn: string;
  };
  pillars: Array<{
    id: string;
    title: string;
    subtitle: string;
    description: string;
    schedule: string;
    platform: string;
  }>;
  leaders: Array<{
    name: string;
    role: string;
    bio: string;
  }>;
  beliefs: Array<{
    title: string;
    description: string;
  }>;
  scheduleItems: Array<{
    day: string;
    time: string;
    title: string;
    channel: string;
    notes: string;
  }>;
  mediaItems: Array<{
    id: string;
    title: string;
    categoryKey: "prayerWorship" | "wordDevotionals" | "monthlyPromise" | "specialBroadcasts";
    speaker: string;
    description: string;
    scripture: string;
  }>;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    ministry: {
      name: "Jesus Good Part Ministries",
      shortName: "JGPM",
      channelName: "Good Part Channel",
      location: "Chennai, India",
      scriptureText:
        "But one thing is needful: and Mary hath chosen that good part, which shall not be taken away from her.",
      scriptureRef: "Luke 10:42",
      dailyPrayerTime: "Daily • 11:00 AM – 12:00 PM IST",
      dailyPrayerPlatform: "Online via Google Meet",
    },
    nav: {
      home: "Home",
      about: "About",
      programs: "Programs",
      contact: "Contact",
      donation: "Donation",
      prayerRequest: "Prayer Request",
      ministries: "Ministries",
      media: "Media",
      gallery: "Gallery",
      prayer: "Prayer & Schedule",
      joinPrayer: "Join Daily Prayer",
      joinPrayerMobile: "Join Daily Prayer (11 AM IST)",
    },
    donation: {
      eyebrow: "Support & Giving",
      title: "Partner With the Ministry",
      desc: "Your prayers and generous support help sustain daily online prayer meetings, worship broadcasts, and outreach through Jesus Good Part Ministries.",
      cardTitle: "Give Cheerfully",
      cardDesc: "To contribute or inquire about ministry support options, please reach out directly via phone or email so we can share verified giving details with you.",
      scripture: "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
      scriptureRef: "2 Corinthians 9:7",
      waysTitle: "How to Support",
      ways: [
        { title: "Phone & WhatsApp Support", detail: "Call or message +91 9790933878 for direct ministry giving details." },
        { title: "Email Inquiry", detail: "Write to jesusgoodpart@gmail.com with the subject 'Ministry Support'." },
        { title: "Pray & Share", detail: "Stand with us in daily prayer and share Good Part Channel broadcasts with others." },
      ],
      contactBtn: "Contact for Giving Details",
    },
    splash: {
      "/": {
        eyebrow: "Welcome",
        title: "Jesus Good Part Ministries",
        subtitle: "Luke 10:42",
      },
      "/about": {
        eyebrow: "About the Ministry",
        title: "Choosing That Good Part",
        subtitle: "Luke 10:42 • Calling & Leadership",
      },
      "/about/katherine-philip": {
        eyebrow: "Ministry Leadership",
        title: "Sis. Katherine Philip",
        subtitle: "Ministry Leader & Speaker",
      },
      "/about/siebert-philip": {
        eyebrow: "Ministry Leadership",
        title: "Siebert Philip",
        subtitle: "Ministry Leader & Broadcast Coordinator",
      },
      "/programs": {
        eyebrow: "Programs",
        title: "Prayer, Word & Worship",
        subtitle: "Daily Fellowship & Outreach",
      },
      "/donation": {
        eyebrow: "Support & Giving",
        title: "Ministry Donation",
        subtitle: "Partnering in Prayer & Broadcasts",
      },
      "/ministries": {
        eyebrow: "Our Ministries",
        title: "Prayer, Word & Worship",
        subtitle: "Daily Fellowship & Outreach",
      },
      "/media": {
        eyebrow: "Good Part Channel",
        title: "Media & Messages",
        subtitle: "Worship, Devotionals & Monthly Promises",
      },
      "/gallery": {
        eyebrow: "Ministry Gallery",
        title: "Moments of Fellowship",
        subtitle: "Drag, Scroll & Explore",
      },
      "/prayer": {
        eyebrow: "Prayer & Schedule",
        title: "Good Part Prayer Time",
        subtitle: "Daily • 11:00 AM – 12:00 PM IST",
      },
      "/contact": {
        eyebrow: "Get in Touch",
        title: "Contact & Fellowship",
        subtitle: "Prayer Support & Connection",
      },
    },
    home: {
      heroDesc:
        "An online Christian ministry rooted in Chennai, India — dedicated to daily corporate prayer, Christ-centered worship, monthly promise words, and encouraging biblical messages for believers everywhere.",
      joinPrayerBtn: "Join Daily Prayer",
      exploreMessagesBtn: "Explore Messages",
      scriptureCardEyebrow: "Our Scriptural Foundation",
      prayerCardTitle: "Good Part Prayer Time",
      quickDailyLabel: "Daily Prayer Meeting",
      quickDailyValue: "11:00 AM – 12:00 PM IST (Google Meet)",
      quickBaseLabel: "Ministry Base",
      quickBaseValue: "Chennai, India • Online Worldwide",
      quickPhoneLabel: "Prayer & Support Line",
      aboutEyebrow: "About the Ministry",
      aboutTitle: "Why “Jesus Good Part”?",
      aboutDesc:
        "Inspired by Luke 10:38–42, where Mary sat at the Lord's feet listening to His word while Martha was distracted by many things, our ministry exists to call believers back to the one thing needful: unhurried communion with Jesus.",
      aboutBodyPrefix: "Broadcasting from Chennai, India as",
      aboutBodySuffix:
        "we host daily online prayer gatherings, share monthly promise words, and stream worship and devotional teachings that strengthen faith in everyday life.",
      aboutBtn: "Read Our Story & Beliefs",
      leaderBadge: "Ministry Leadership",
      whatWeDoEyebrow: "What We Do",
      whatWeDoTitle: "Serving Through Prayer, Word & Worship",
      whatWeDoDesc:
        "Every gathering and broadcast is centered on helping believers pause from the rush of life and choose the good part in Christ.",
      viewAllPrograms: "View all ministry programs",
      mediaEyebrow: "Good Part Channel",
      mediaTitle: "Messages, Worship & Monthly Promises",
      mediaDesc:
        "Explore our primary broadcast themes streamed on YouTube and shared with our Facebook fellowship community.",
      watchYoutube: "Watch on YouTube",
      browseMediaBtn: "Browse All Media Series",
      visitChannelBtn: "Visit Good Part Channel",
      ctaEyebrow: "Walk With Us in Prayer",
      ctaTitle: "Need Prayer or Want to Join Daily Fellowship?",
      ctaDesc:
        "Reach out to Jesus Good Part Ministries by phone, email, or through our social pages. We would be honored to pray with you.",
      submitPrayerBtn: "Submit Prayer Request",
      followFbBtn: "Follow on Facebook",
    },
    about: {
      eyebrow: "About the Ministry",
      title: "Choosing That Good Part",
      desc: "Founded on the words of Jesus in Luke 10:42, Jesus Good Part Ministries is a Christ-centered online ministry based in Chennai, India.",
      storyHeading: "Our Calling & Origin",
      storyP1:
        "In the Gospel of Luke, Jesus visited the home of Martha and Mary. While Martha was weighed down by many preparations, Mary sat quietly at the Lord's feet, listening to His word. Jesus affirmed her devotion: “One thing is needful: and Mary hath chosen that good part, which shall not be taken away from her.”",
      storyP2:
        "Jesus Good Part Ministries (JGPM)—also known through its broadcast outreach as Good Part Channel—carries this same invitation into today's busy world. From Chennai, India, we gather believers online each day for prayer, worship, and encouragement from Scripture.",
      servingBadge: "Serving from Chennai, India to homes everywhere",
      anchorLabel: "Anchor Scripture",
      beliefsEyebrow: "What Guides Us",
      beliefsTitle: "Core Pillars of Faith & Fellowship",
      leadersEyebrow: "Ministry Leadership",
      leadersTitle: "Servants Leading the Fellowship",
      leadersDesc:
        "Faithfully stewarding daily prayer, worship broadcasts, and monthly promise messages.",
      joinFellowshipBtn: "Join Our Daily Prayer Fellowship",
    },
    ministries: {
      eyebrow: "Our Ministries",
      title: "Expressions of Worship, Prayer & Word",
      desc: "Every program under Jesus Good Part Ministries is designed to nurture a steady, joyful walk with Christ.",
      platformLabel: "Platform:",
      connectLink: "Connect",
      outreachEyebrow: "Digital Outreach",
      outreachTitle: "Stay Connected Across Platforms",
      outreachDesc:
        "Join our online broadcasts on Good Part Channel (YouTube) and daily scripture updates on Facebook.",
      youtubeBtn: "YouTube",
      facebookBtn: "Facebook",
    },
    media: {
      eyebrow: "Good Part Channel",
      title: "Messages, Worship & Broadcasts",
      desc: "Browse our core teaching series, worship sessions, and monthly promise broadcasts streamed from Chennai, India.",
      categories: {
        all: "All",
        prayerWorship: "Prayer & Worship",
        wordDevotionals: "Word & Devotionals",
        monthlyPromise: "Monthly Promise",
        specialBroadcasts: "Special Broadcasts",
      },
      watchChannel: "Watch on Good Part Channel",
      viewFacebook: "View on Facebook",
      bannerEyebrow: "Official Broadcast Channels",
      bannerTitle: "Subscribe & Follow for Live Streams",
      bannerDesc:
        "Access full message archives, worship sessions, and daily updates directly on YouTube and Facebook.",
      youtubeBtn: "YouTube Channel",
      facebookBtn: "Facebook Page",
    },
    gallery: {
      hint: "Drag, scroll, or click any frame to explore",
      photos: [
        {
          title: "The Living Word",
          caption: "Mary hath chosen that good part, which shall not be taken away from her. — Luke 10:42",
        },
        {
          title: "Worship & Praise",
          caption: "Gathering in spirit and truth through Good Part Channel.",
        },
        {
          title: "Sanctuary Light",
          caption: "Daily Good Part Prayer Time — 11:00 AM to 12:00 PM IST.",
        },
        {
          title: "Daily Devotion",
          caption: "Thy word is a lamp unto my feet, and a light unto my path. — Psalm 119:105",
        },
        {
          title: "New Mercies",
          caption: "Monthly Promise Words to anchor each new season in hope.",
        },
        {
          title: "Fellowship",
          caption: "United in prayer and encouragement across homes and nations.",
        },
        {
          title: "Promise Word",
          caption: "For all the promises of God in him are yea, and in him Amen. — 2 Corinthians 1:20",
        },
        {
          title: "Still Waters",
          caption: "He leadeth me beside the still waters. He restoreth my soul. — Psalm 23:2–3",
        },
      ],
    },
    prayer: {
      eyebrow: "Prayer & Schedule",
      title: "Good Part Prayer Time",
      desc: "Join believers online every day as we seek the Lord together in prayer, worship, and scripture.",
      dailyBadge: "Daily Gathering",
      dailyDesc:
        "Held daily via Google Meet to foster community prayer life and spiritual growth. Contact us by phone or email to receive the current Google Meet link for today's session.",
      requestLinkLabel: "Request Meeting Link / Prayer Line",
      scheduleHeading: "Ministry Schedule",
      scheduleSub: "Regular prayer and broadcast times (IST).",
      formTitle: "Share a Prayer Request",
      formSub: "Our ministry team prays over every request during Good Part Prayer Time.",
      nameLabel: "Your Name",
      namePlaceholder: "e.g., Hannah",
      contactLabel: "Phone or Email (Optional)",
      contactPlaceholder: "+91 ... or email",
      focusLabel: "Prayer Focus",
      focusOptions: [
        "Family & Healing",
        "Spiritual Growth & Guidance",
        "Thanksgiving & Praise Report",
        "Provision & Peace",
        "Other Request",
      ],
      messageLabel: "How can we pray for you?",
      messagePlaceholder: "Share your prayer need...",
      submitBtn: "Prepare Prayer Request",
      preparedTitle: "Prayer Request Prepared",
      preparedDesc:
        "Thank you. Because this showcase website runs without a backend server, you can send your prepared request directly via email or call our prayer line.",
      sendEmailBtn: "Send via Email App",
      callBtn: "Call",
      anotherBtn: "Write another prayer request",
    },
    contact: {
      eyebrow: "Get in Touch",
      title: "Connect With Our Ministry",
      desc: "Whether you need prayer support, want to join our daily Google Meet fellowship, or have a question about our broadcasts, we are glad to hear from you.",
      directHeading: "Direct Contact",
      phoneLabel: "Phone & Prayer Line",
      emailLabel: "Email",
      locationLabel: "Location",
      hoursLabel: "Daily Prayer Hours",
      followHeading: "Follow Us Online",
      followDesc: "Stay updated with daily devotionals, livestreams, and ministry announcements.",
      fbLabel: "Facebook — Jesus Good Part Ministries",
      ytLabel: "YouTube — Good Part Channel",
      visitLabel: "Visit",
      formTitle: "Send Us a Message",
      formSub: "Reach out regarding daily Google Meet prayer links, fellowship, or ministry support.",
      nameLabel: "Full Name",
      namePlaceholder: "Your name",
      emailInputLabel: "Email Address",
      subjectLabel: "Subject",
      defaultSubject: "Fellowship & Ministry Inquiry",
      messageLabel: "Message",
      messagePlaceholder: "Write your message...",
      submitBtn: "Prepare Message",
      readyTitle: "Message Ready to Send",
      readyDesc:
        "Thank you for reaching out to Jesus Good Part Ministries. Click below to open your email client with your message pre-filled.",
      openEmailBtn: "Open Email Client",
      editBtn: "Edit Message",
    },
    footer: {
      navHeading: "Navigation",
      fellowshipHeading: "Fellowship & Broadcasts",
      prayerTitle: "Good Part Prayer Time",
      contactHeading: "Contact & Prayer Support",
      rights: "All rights reserved.",
      rootedIn: "Rooted in Luke 10:42 • Chennai, India",
    },
    pillars: [
      {
        id: "good-part-prayer",
        title: "Good Part Prayer Time",
        subtitle: "Daily Online Fellowship",
        description:
          "A dedicated daily hour of corporate intercession, thanksgiving, and waiting on the Lord together in unity.",
        schedule: "Daily, 11:00 AM – 12:00 PM IST",
        platform: "Google Meet",
      },
      {
        id: "good-part-channel",
        title: "Good Part Channel",
        subtitle: "YouTube Broadcasts & Worship",
        description:
          "Streaming Christ-centered sermons, worship series, and motivational devotionals from Chennai to homes worldwide.",
        schedule: "Weekly & Special Broadcasts",
        platform: "YouTube (@Jesusgoodpartministries)",
      },
      {
        id: "monthly-promise",
        title: "Monthly Promise Word",
        subtitle: "Scriptural Direction & Hope",
        description:
          "Each month opens with a prayerfully sought Word of Promise to anchor believers in faith, peace, and obedience.",
        schedule: "1st of Every Month",
        platform: "YouTube & Facebook",
      },
      {
        id: "facebook-community",
        title: "Online Community Care",
        subtitle: "Devotionals & Prayer Support",
        description:
          "Sharing daily encouragement, ministry updates, and personal prayer support for families and individuals.",
        schedule: "Ongoing Fellowship",
        platform: "Facebook & Direct Contact",
      },
    ],
    leaders: [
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
    ],
    beliefs: [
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
    ],
    scheduleItems: [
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
    ],
    mediaItems: [
      {
        id: "monthly-promise-series",
        title: "Monthly Promise Word & Prayer",
        categoryKey: "monthlyPromise",
        speaker: "Sis. Katherine Philip",
        description:
          "Entering each new month anchored in God's promises with scripture exposition and corporate prayer.",
        scripture: "2 Corinthians 1:20",
      },
      {
        id: "good-part-prayer-live",
        title: "Good Part Prayer Time",
        categoryKey: "prayerWorship",
        speaker: "Sis. Katherine Philip & Siebert Philip",
        description:
          "Live prayer and worship sessions focused on spiritual renewal, healing, and intercession for families and nations.",
        scripture: "Luke 10:42",
      },
      {
        id: "worship-series",
        title: "Worship & Adoration Series",
        categoryKey: "prayerWorship",
        speaker: "Good Part Channel",
        description:
          "Reverent worship songs and soaking prayer moments designed to draw hearts closer to the presence of Jesus.",
        scripture: "Psalm 27:4",
      },
      {
        id: "motivational-devotionals",
        title: "Motivational Devotionals",
        categoryKey: "wordDevotionals",
        speaker: "Sis. Katherine Philip",
        description:
          "Short, practical biblical reflections offering strength, courage, and clarity for everyday Christian living.",
        scripture: "Joshua 1:9",
      },
      {
        id: "special-prayer-broadcasts",
        title: "Special Prayer Broadcasts",
        categoryKey: "specialBroadcasts",
        speaker: "Sis. Katherine Philip & Siebert Philip",
        description:
          "Extended seasons of fasting, intercession, and encouragement during times of need and spiritual focus.",
        scripture: "Jeremiah 33:3",
      },
      {
        id: "facebook-devotional-updates",
        title: "Daily Scripture & Ministry Updates",
        categoryKey: "wordDevotionals",
        speaker: "Jesus Good Part Ministries",
        description:
          "Follow our Facebook page for daily encouragement, prayer reminders, and upcoming broadcast announcements.",
        scripture: "Psalm 119:105",
      },
    ],
  },

  ta: {
    ministry: {
      name: "இயேசு நல்ல பங்கு ஊழியங்கள்",
      shortName: "JGPM",
      channelName: "நல்ல பங்கு சேனல்",
      location: "சென்னை, இந்தியா",
      scriptureText:
        "தேவையானது ஒன்றே, மரியாள் தன்னை விட்டெடுபடாத நல்ல பங்கைத் தெரிந்துகொண்டாள்.",
      scriptureRef: "லூக்கா 10:42",
      dailyPrayerTime: "தினமும் • காலை 11:00 – மதியம் 12:00 (IST)",
      dailyPrayerPlatform: "Google Meet வழியாக ஆன்லைன்",
    },
    nav: {
      home: "முகப்பு",
      about: "எங்களைப் பற்றி",
      programs: "நிகழ்ச்சிகள்",
      contact: "தொடர்பு",
      donation: "நன்கொடை",
      prayerRequest: "ஜெப விண்ணப்பம்",
      ministries: "ஊழியங்கள்",
      media: "செய்திகள்",
      gallery: "படத்தொகுப்பு",
      prayer: "ஜெபம் & நேரம்",
      joinPrayer: "தினசரி ஜெபத்தில் இணைய",
      joinPrayerMobile: "தினசரி ஜெபம் (காலை 11 மணி)",
    },
    donation: {
      eyebrow: "ஆதரவு & காணிக்கை",
      title: "ஊழியத்துடன் இணையுங்கள்",
      desc: "உங்கள் ஜெபமும் தாராளமான ஆதரவும் தினசரி ஆன்லைன் ஜெபக் கூட்டங்கள் மற்றும் நற்செய்தி ஒளிபரப்புகளைத் தொடர்ந்து நடத்த உதவுகிறது.",
      cardTitle: "உற்சாகமாய்க் கொடுங்கள்",
      cardDesc: "காணிக்கை அல்லது ஊழிய ஆதரவு விவரங்களுக்கு தொலைபேசி அல்லது மின்னஞ்சல் மூலம் நேரடியாகத் தொடர்பு கொள்ளவும்.",
      scripture: "அவனவன் விசனமாயுமல்ல, கட்டாயமாயுமல்ல, தன் மனதில் நியமித்தபடியே கொடுக்கக்கடவன்; உற்சாகமாய்க் கொடுக்கிறவனிடத்தில் தேவன் பிரியமாயிருக்கிறார்.",
      scriptureRef: "2 கொரிந்தியர் 9:7",
      waysTitle: "ஆதரவு அளிக்கும் வழிகள்",
      ways: [
        { title: "தொலைபேசி உதவி", detail: "நேரடி விவரங்களுக்கு +91 9790933878 என்ற எண்ணில் தொடர்பு கொள்ளவும்." },
        { title: "மின்னஞ்சல் தொடர்பு", detail: "jesusgoodpart@gmail.com என்ற முகவரிக்கு எழுதவும்." },
        { title: "ஜெபம் & பகிர்வு", detail: "தினசரி ஜெபத்தில் எங்களுடன் இணைந்து நல்ல பங்கு சேனல் செய்திகளைப் பகிருங்கள்." },
      ],
      contactBtn: "விவரங்களுக்குத் தொடர்பு கொள்ள",
    },
    splash: {
      "/": {
        eyebrow: "நல்வரவு",
        title: "இயேசு நல்ல பங்கு ஊழியங்கள்",
        subtitle: "லூக்கா 10:42",
      },
      "/about": {
        eyebrow: "ஊழியத்தைப் பற்றி",
        title: "நல்ல பங்கைத் தெரிந்துகொள்ளுதல்",
        subtitle: "லூக்கா 10:42 • அழைப்பு & தலைமை",
      },
      "/about/katherine-philip": {
        eyebrow: "ஊழியத் தலைமை",
        title: "சகோ. காத்தரின் பிலிப்",
        subtitle: "ஊழியத் தலைவர் & செய்தியாளர்",
      },
      "/about/siebert-philip": {
        eyebrow: "ஊழியத் தலைமை",
        title: "சீபர்ட் பிலிப்",
        subtitle: "ஊழியத் தலைவர் & ஒளிபரப்பு ஒருங்கிணைப்பாளர்",
      },
      "/programs": {
        eyebrow: "நிகழ்ச்சிகள்",
        title: "ஜெபம், வசனம் & ஆராதனை",
        subtitle: "தினசரி ஐக்கியம் & ஒளிபரப்பு",
      },
      "/donation": {
        eyebrow: "ஆதரவு & காணிக்கை",
        title: "ஊழிய நன்கொடை",
        subtitle: "ஜெபத்திலும் ஊழியத்திலும் பங்கேற்பு",
      },
      "/ministries": {
        eyebrow: "எங்கள் ஊழியங்கள்",
        title: "ஜெபம், வசனம் & ஆராதனை",
        subtitle: "தினசரி ஐக்கியம் & ஒளிபரப்பு",
      },
      "/media": {
        eyebrow: "நல்ல பங்கு சேனல்",
        title: "செய்திகள் & ஆராதனை",
        subtitle: "தேவ செய்திகள் & மாதாந்திர வாக்குத்தத்தம்",
      },
      "/gallery": {
        eyebrow: "ஊழியப் படத்தொகுப்பு",
        title: "ஐக்கியத்தின் தருணங்கள்",
        subtitle: "இழுத்து, சுழற்றிப் பார்க்கவும்",
      },
      "/prayer": {
        eyebrow: "ஜெபம் & அட்டவணை",
        title: "நல்ல பங்கு ஜெப நேரம்",
        subtitle: "தினமும் • காலை 11:00 – மதியம் 12:00",
      },
      "/contact": {
        eyebrow: "தொடர்பு கொள்ள",
        title: "தொடர்பு & ஐக்கியம்",
        subtitle: "ஜெப உதவி & தொடர்பு",
      },
    },
    home: {
      heroDesc:
        "சென்னையைத் தளமாகக் கொண்ட ஆன்லைன் கிறிஸ்தவ ஊழியம் — தினசரி ஜெபம், கிறிஸ்துவை மையப்படுத்திய ஆராதனை, மாதாந்திர வாக்குத்தத்த வார்த்தைகள் மற்றும் வேதாகம செய்திகளை உலகெங்கும் பகிர்கிறோம்.",
      joinPrayerBtn: "தினசரி ஜெபத்தில் இணைய",
      exploreMessagesBtn: "செய்திகளைப் பார்க்க",
      scriptureCardEyebrow: "எங்கள் வேதாகம அடித்தளம்",
      prayerCardTitle: "நல்ல பங்கு ஜெப நேரம்",
      quickDailyLabel: "தினசரி ஜெபக் கூட்டம்",
      quickDailyValue: "காலை 11:00 – மதியம் 12:00 IST (Google Meet)",
      quickBaseLabel: "ஊழியத் தளம்",
      quickBaseValue: "சென்னை, இந்தியா • உலகளாவிய ஆன்லைன்",
      quickPhoneLabel: "ஜெபம் & உதவி எண்",
      aboutEyebrow: "ஊழியத்தைப் பற்றி",
      aboutTitle: "ஏன் “இயேசு நல்ல பங்கு”?",
      aboutDesc:
        "லூக்கா 10:38–42-ல் மார்த்தாள் பல காரியங்களில் கவலைப்பட்டபோது, மரியாள் இயேசுவின் பாதத்தில் அமர்ந்து அவருடைய வசனத்தைக் கேட்டாள். உலகின் பரபரப்பில் தேவையான ஒன்றாகிய இயேசுவுடனான ஐக்கியத்திற்கு அழைப்பதே எங்கள் நோக்கம்.",
      aboutBodyPrefix: "சென்னையிலிருந்து ஒளிபரப்பாகும்",
      aboutBodySuffix:
        "மூலம் தினசரி ஆன்லைன் ஜெபக் கூட்டங்கள், மாதாந்திர வாக்குத்தத்த செய்திகள் மற்றும் விசுவாசத்தை வளர்க்கும் ஆராதனைகளை நடத்துகிறோம்.",
      aboutBtn: "எங்கள் வரலாறு & விசுவாசம்",
      leaderBadge: "ஊழியத் தலைமை",
      whatWeDoEyebrow: "நாங்கள் செய்வது",
      whatWeDoTitle: "ஜெபம், வசனம் & ஆராதனை மூலம் சேவை",
      whatWeDoDesc:
        "வாழ்க்கையின் ஓட்டத்திலிருந்து சற்று அமைதியாகி கிறிஸ்துவில் நல்ல பங்கைத் தெரிந்துகொள்ள ஒவ்வொரு கூட்டமும் உதவுகிறது.",
      viewAllPrograms: "அனைத்து ஊழியங்களையும் பார்க்க",
      mediaEyebrow: "நல்ல பங்கு சேனல்",
      mediaTitle: "செய்திகள், ஆராதனை & மாதாந்திர வாக்குத்தத்தம்",
      mediaDesc:
        "YouTube-ல் ஒளிபரப்பாகும் மற்றும் Facebook-ல் பகிரப்படும் எங்கள் முக்கிய நிகழ்ச்சிகளைப் பாருங்கள்.",
      watchYoutube: "YouTube-ல் பார்க்க",
      browseMediaBtn: "அனைத்து செய்திகளையும் பார்க்க",
      visitChannelBtn: "நல்ல பங்கு சேனலுக்குச் செல்ல",
      ctaEyebrow: "ஜெபத்தில் எங்களுடன் இணையுங்கள்",
      ctaTitle: "ஜெப உதவி தேவையா அல்லது தினசரி ஜெபத்தில் இணைய விருப்பமா?",
      ctaDesc:
        "தொலைபேசி, மின்னஞ்சல் அல்லது சமூக வலைத்தளங்கள் மூலம் இயேசு நல்ல பங்கு ஊழியங்களைத் தொடர்பு கொள்ளுங்கள். உங்களுக்காக ஜெபிக்கக் காத்திருக்கிறோம்.",
      submitPrayerBtn: "ஜெப விண்ணப்பம் அனுப்ப",
      followFbBtn: "Facebook-ல் பின்தொடர",
    },
    about: {
      eyebrow: "ஊழியத்தைப் பற்றி",
      title: "நல்ல பங்கைத் தெரிந்துகொள்ளுதல்",
      desc: "லூக்கா 10:42-ன் அடிப்படையில் சென்னையில் இருந்து இயங்கும் கிறிஸ்தவ ஆன்லைன் ஊழியம்.",
      storyHeading: "எங்கள் அழைப்பும் தொடக்கமும்",
      storyP1:
        "லூக்கா நற்செய்தியில், இயேசு மார்த்தாள் மற்றும் மரியாளின் வீட்டிற்குச் சென்றார். மார்த்தாள் பல வேலைகளில் கவனம் செலுத்தியபோது, மரியாள் கர்த்தரின் பாதத்தில் அமர்ந்து அவருடைய வசனத்தைக் கேட்டாள். 'தேவையானது ஒன்றே, மரியாள் நல்ல பங்கைத் தெரிந்துகொண்டாள்' என்று இயேசு கூறினார்.",
      storyP2:
        "இயேசு நல்ல பங்கு ஊழியங்கள் (JGPM) — நல்ல பங்கு சேனல் மூலமாக — இன்றைய பரபரப்பான உலகில் விசுவாசிகளை தினமும் ஜெபம், ஆராதனை மற்றும் வேதாகமத்தின் மூலம் தேவ சமூகத்திற்கு அழைத்து வருகிறது.",
      servingBadge: "சென்னையிலிருந்து உலகெங்கும் உள்ள இல்லங்களுக்கு சேவை",
      anchorLabel: "ஆதார வசனம்",
      beliefsEyebrow: "எங்களை வழிநடத்துவது",
      beliefsTitle: "விசுவாசத்தின் அடிப்படைத் தூண்கள்",
      leadersEyebrow: "ஊழியத் தலைமை",
      leadersTitle: "ஐக்கியத்தை வழிநடத்தும் ஊழியர்கள்",
      leadersDesc: "தினசரி ஜெபம், ஆராதனை ஒளிபரப்புகள் மற்றும் வாக்குத்தத்த செய்திகளை உண்மையுடன் நடத்துகிறார்கள்.",
      joinFellowshipBtn: "தினசரி ஜெப ஐக்கியத்தில் இணைய",
    },
    ministries: {
      eyebrow: "எங்கள் ஊழியங்கள்",
      title: "ஆராதனை, ஜெபம் & வசனப் பணிகள்",
      desc: "கிறிஸ்துவில் உறுதியான, மகிழ்ச்சியான ஆவிக்குரிய வாழ்வை வளர்க்க ஒவ்வொரு ஊழியமும் வடிவமைக்கப்பட்டுள்ளது.",
      platformLabel: "தளம்:",
      connectLink: "இணைய",
      outreachEyebrow: "டிஜிட்டல் ஊழியம்",
      outreachTitle: "எல்லா தளங்களிலும் இணைந்திருங்கள்",
      outreachDesc: "நல்ல பங்கு சேனல் (YouTube) மற்றும் Facebook பக்கத்தில் எங்கள் ஒளிபரப்புகளைத் தொடருங்கள்.",
      youtubeBtn: "YouTube",
      facebookBtn: "Facebook",
    },
    media: {
      eyebrow: "நல்ல பங்கு சேனல்",
      title: "செய்திகள், ஆராதனை & ஒளிபரப்புகள்",
      desc: "சென்னையிலிருந்து ஒளிபரப்பாகும் தேவ செய்திகள், ஆராதனைகள் மற்றும் மாதாந்திர வாக்குத்தத்தங்களைப் பாருங்கள்.",
      categories: {
        all: "அனைத்தும்",
        prayerWorship: "ஜெபம் & ஆராதனை",
        wordDevotionals: "வசனம் & தியானம்",
        monthlyPromise: "மாதாந்திர வாக்குத்தத்தம்",
        specialBroadcasts: "சிறப்பு ஒளிபரப்புகள்",
      },
      watchChannel: "நல்ல பங்கு சேனலில் பார்க்க",
      viewFacebook: "Facebook-ல் பார்க்க",
      bannerEyebrow: "அதிகாரப்பூர்வ ஒளிபரப்புத் தளங்கள்",
      bannerTitle: "நேரலைக்காக Subscribe & Follow செய்யுங்கள்",
      bannerDesc: "முழு செய்திகள், ஆராதனைகள் மற்றும் தினசரி அறிவிப்புகளை YouTube மற்றும் Facebook-ல் காணலாம்.",
      youtubeBtn: "YouTube சேனல்",
      facebookBtn: "Facebook பக்கம்",
    },
    gallery: {
      hint: "பார்க்க இழுக்கவும், சுழற்றவும் அல்லது கிளிக் செய்யவும்",
      photos: [
        {
          title: "ஜீவனுள்ள வசனம்",
          caption: "மரியாள் தன்னை விட்டெடுபடாத நல்ல பங்கைத் தெரிந்துகொண்டாள். — லூக்கா 10:42",
        },
        {
          title: "ஆராதனையும் துதியும்",
          caption: "நல்ல பங்கு சேனல் வழியாக ஆவியோடும் உண்மையோடும் ஆராதித்தல்.",
        },
        {
          title: "பரிசுத்த ஒளி",
          caption: "தினசரி நல்ல பங்கு ஜெப நேரம் — காலை 11:00 முதல் 12:00 வரை.",
        },
        {
          title: "தினசரி தியானம்",
          caption: "உம்முடைய வசனம் என் கால்களுக்குத் தீபமும், என் பாதைக்கு வெளிச்சமுமாயிருக்கிறது. — சங்கீதம் 119:105",
        },
        {
          title: "புதிய கிருபைகள்",
          caption: "ஒவ்வொரு மாதத்தையும் நம்பிக்கையுடன் தொடங்க வாக்குத்தத்த வார்த்தை.",
        },
        {
          title: "ஐக்கியம்",
          caption: "இல்லங்கள் தோறும் ஜெபத்திலும் விசுவாசத்திலும் இணைந்திருத்தல்.",
        },
        {
          title: "வாக்குத்தத்த வசனம்",
          caption: "தேவனுடைய வாக்குத்தத்தங்களெல்லாம் இயேசு கிறிஸ்துவுக்குள் ஆம் என்றும் ஆமென் என்றும் இருக்கிறது. — 2 கொரிந்தியர் 1:20",
        },
        {
          title: "அமர்ந்த தண்ணீர்கள்",
          caption: "அமர்ந்த தண்ணீரண்டையில் என்னை நடத்துகிறார். — சங்கீதம் 23:2",
        },
      ],
    },
    prayer: {
      eyebrow: "ஜெபம் & அட்டவணை",
      title: "நல்ல பங்கு ஜெப நேரம்",
      desc: "தினமும் ஆன்லைனில் இணைந்து ஜெபம், ஆராதனை மற்றும் வசனத்தில் கர்த்தரைத் தேடுவோம்.",
      dailyBadge: "தினசரி கூட்டம்",
      dailyDesc:
        "தினமும் Google Meet வழியாக நடைபெறுகிறது. இன்றைய கூட்டத்திற்கான இணைப்பைப் பெற தொலைபேசி அல்லது மின்னஞ்சல் மூலம் தொடர்பு கொள்ளவும்.",
      requestLinkLabel: "ஜெப இணைப்பு / தொலைபேசி உதவி",
      scheduleHeading: "ஊழிய அட்டவணை",
      scheduleSub: "வழக்கமான ஜெபம் மற்றும் ஒளிபரப்பு நேரங்கள் (IST).",
      formTitle: "ஜெப விண்ணப்பம் அனுப்பவும்",
      formSub: "நல்ல பங்கு ஜெப நேரத்தில் ஒவ்வொரு விண்ணப்பத்திற்காகவும் ஜெபிக்கிறோம்.",
      nameLabel: "உங்கள் பெயர்",
      namePlaceholder: "எ.கா., ஹன்னா",
      contactLabel: "தொலைபேசி அல்லது மின்னஞ்சல் (விருப்பம்)",
      contactPlaceholder: "+91 ... அல்லது email",
      focusLabel: "ஜெபக் காரியம்",
      focusOptions: [
        "குடும்பம் & சுகம்",
        "ஆவிக்குரிய வளர்ச்சி & வழிநடத்துதல்",
        "நன்றி & சாட்சி",
        "ஆசீர்வாதம் & சமாதானம்",
        "மற்ற விண்ணப்பம்",
      ],
      messageLabel: "உங்களுக்காக எவ்வாறு ஜெபிக்க வேண்டும்?",
      messagePlaceholder: "உங்கள் ஜெபத் தேவையைப் பகிரவும்...",
      submitBtn: "ஜெப விண்ணப்பத்தைத் தயார் செய்",
      preparedTitle: "ஜெப விண்ணப்பம் தயாரானது",
      preparedDesc:
        "நன்றி. மின்னஞ்சல் செயலி வழியாக நேரடியாக அனுப்பலாம் அல்லது எங்கள் ஜெப எண்ணில் அழைக்கலாம்.",
      sendEmailBtn: "மின்னஞ்சல் மூலம் அனுப்ப",
      callBtn: "அழைக்க",
      anotherBtn: "மற்றொரு ஜெப விண்ணப்பம் எழுத",
    },
    contact: {
      eyebrow: "தொடர்பு கொள்ள",
      title: "எங்கள் ஊழியத்துடன் இணையுங்கள்",
      desc: "ஜெப உதவி, தினசரி Google Meet இணைப்பு அல்லது ஒளிபரப்பு குறித்த தகவல்களுக்கு எங்களைத் தொடர்பு கொள்ளுங்கள்.",
      directHeading: "நேரடித் தொடர்பு",
      phoneLabel: "தொலைபேசி & ஜெப எண்",
      emailLabel: "மின்னஞ்சல்",
      locationLabel: "இடம்",
      hoursLabel: "தினசரி ஜெப நேரம்",
      followHeading: "ஆன்லைனில் பின்தொடர",
      followDesc: "தினசரி வசனங்கள் மற்றும் நேரலை அறிவிப்புகளைப் பெற இணைந்திருங்கள்.",
      fbLabel: "Facebook — இயேசு நல்ல பங்கு ஊழியங்கள்",
      ytLabel: "YouTube — நல்ல பங்கு சேனல்",
      visitLabel: "பார்க்க",
      formTitle: "செய்தி அனுப்பவும்",
      formSub: "Google Meet ஜெப இணைப்பு, ஐக்கியம் அல்லது ஊழிய உதவிக்குத் தொடர்பு கொள்ளுங்கள்.",
      nameLabel: "முழுப் பெயர்",
      namePlaceholder: "உங்கள் பெயர்",
      emailInputLabel: "மின்னஞ்சல் முகவரி",
      subjectLabel: "பொருள்",
      defaultSubject: "ஐக்கியம் & ஊழியத் தொடர்பு",
      messageLabel: "செய்தி",
      messagePlaceholder: "உங்கள் செய்தியை எழுதவும்...",
      submitBtn: "செய்தியைத் தயார் செய்",
      readyTitle: "செய்தி அனுப்பத் தயார்",
      readyDesc: "தொடர்பு கொண்டமைக்கு நன்றி. உங்கள் மின்னஞ்சல் செயலியில் அனுப்ப கீழே கிளிக் செய்யவும்.",
      openEmailBtn: "மின்னஞ்சல் செயலியைத் திற",
      editBtn: "செய்தியைத் திருத்த",
    },
    footer: {
      navHeading: "வழிசெலுத்தல்",
      fellowshipHeading: "ஐக்கியம் & ஒளிபரப்பு",
      prayerTitle: "நல்ல பங்கு ஜெப நேரம்",
      contactHeading: "தொடர்பு & ஜெப உதவி",
      rights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
      rootedIn: "லூக்கா 10:42 • சென்னை, இந்தியா",
    },
    pillars: [
      {
        id: "good-part-prayer",
        title: "நல்ல பங்கு ஜெப நேரம்",
        subtitle: "தினசரி ஆன்லைன் ஐக்கியம்",
        description: "ஒருமனதுடன் நன்றியோடும் விண்ணப்பத்தோடும் கர்த்தருக்குக் காத்திருக்கும் தினசரி ஒரு மணி நேர ஜெபம்.",
        schedule: "தினமும், காலை 11:00 – 12:00 IST",
        platform: "Google Meet",
      },
      {
        id: "good-part-channel",
        title: "நல்ல பங்கு சேனல்",
        subtitle: "YouTube ஒளிபரப்பு & ஆராதனை",
        description: "சென்னையிலிருந்து உலகெங்கும் உள்ள இல்லங்களுக்கு வேதாகம செய்திகள் மற்றும் ஆராதனைகளை ஒளிபரப்புகிறோம்.",
        schedule: "வாராந்திர & சிறப்பு ஒளிபரப்பு",
        platform: "YouTube (@Jesusgoodpartministries)",
      },
      {
        id: "monthly-promise",
        title: "மாதாந்திர வாக்குத்தத்தம்",
        subtitle: "வேதாகம வழிநடத்துதல் & நம்பிக்கை",
        description: "ஒவ்வொரு மாதத் தொடக்கத்திலும் விசுவாசத்தையும் சமாதானத்தையும் தரும் தேவனின் வாக்குத்தத்த வார்த்தை.",
        schedule: "மாதத்தின் முதல் நாள்",
        platform: "YouTube & Facebook",
      },
      {
        id: "facebook-community",
        title: "ஆன்லைன் சபை அக்கறை",
        subtitle: "தியானம் & ஜெப உதவி",
        description: "குடும்பங்களுக்கும் தனிநபர்களுக்கும் தினசரி உற்சாகமும் தனிப்பட்ட ஜெப உதவியும்.",
        schedule: "தொடர் ஐக்கியம்",
        platform: "Facebook & நேரடித் தொடர்பு",
      },
    ],
    leaders: [
      {
        name: "சகோ. காத்தரின் பிலிப்",
        role: "ஊழியத் தலைவர் & செய்தியாளர்",
        bio: "தினசரி ஜெபக் கூட்டங்களை வழிநடத்தி, மாதாந்திர வாக்குத்தத்தங்களையும் வேதாகம செய்திகளையும் பகிர்கிறார்.",
      },
      {
        name: "சீபர்ட் பிலிப்",
        role: "ஊழியத் தலைவர் & ஒளிபரப்பு ஒருங்கிணைப்பாளர்",
        bio: "சகோ. காத்தரின் பிலிப் உடன் இணைந்து ஆராதனை, ஜெப ஒளிபரப்பு மற்றும் ஆன்லைன் ஐக்கியத்தை நடத்துகிறார்.",
      },
    ],
    beliefs: [
      {
        title: "கிறிஸ்துவே மையம்",
        description: "லூக்கா 10:42-ல் மரியாளைப் போல இயேசுவின் பாதத்தில் அமர்ந்து அவருடைய வசனத்தைக் கேட்பதே முதன்மையானது.",
      },
      {
        title: "தினசரி ஜெபத்தின் வல்லமை",
        description: "ஒருமனப்பட்ட தினசரி ஜெபம் ஆறுதல், வழிநடத்துதல் மற்றும் மறுரூபத்தைக் கொண்டுவரும் என்று நம்புகிறோம்.",
      },
      {
        title: "ஜீவனுள்ள தேவ வசனம்",
        description: "நல்ல பங்கு சேனலில் பகிரப்படும் ஒவ்வொரு செய்திக்கும் வேதாகமமே அஸ்திபாரம்.",
      },
      {
        title: "உலகளாவிய ஆன்லைன் ஐக்கியம்",
        description: "சென்னையிலிருந்து டிஜிட்டல் ஒளிபரப்பு மற்றும் ஆன்லைன் ஜெப அறைகள் மூலம் அனைவரையும் இணைக்கிறோம்.",
      },
    ],
    scheduleItems: [
      {
        day: "திங்கள் – ஞாயிறு (தினமும்)",
        time: "காலை 11:00 – மதியம் 12:00 IST",
        title: "நல்ல பங்கு ஜெப நேரம்",
        channel: "Google Meet",
        notes: "ஜெபம், வேத வாசிப்பு மற்றும் ஆவிக்குரிய வளர்ச்சிக்கான திறந்த ஆன்லைன் கூட்டம்.",
      },
      {
        day: "மாதத்தின் 1-ஆம் தேதி",
        time: "காலை ஒளிபரப்பு",
        title: "மாதாந்திர வாக்குத்தத்த வார்த்தை",
        channel: "YouTube & Facebook",
        notes: "புதிய மாதத்திற்கான தேவனின் வாக்குத்தத்த செய்தி மற்றும் ஜெபம்.",
      },
      {
        day: "வாராந்திரம்",
        time: "திட்டமிடப்பட்ட நேரலை",
        title: "வசனம் & ஆராதனைத் தொடர்",
        channel: "நல்ல பங்கு சேனல் (YouTube)",
        notes: "கிறிஸ்தவ செய்திகள், ஆராதனை மற்றும் ஊக்கமளிக்கும் தியானங்கள்.",
      },
    ],
    mediaItems: [
      {
        id: "monthly-promise-series",
        title: "மாதாந்திர வாக்குத்தத்தம் & ஜெபம்",
        categoryKey: "monthlyPromise",
        speaker: "சகோ. காத்தரின் பிலிப்",
        description: "தேவனின் வாக்குத்தத்தங்களுடனும் ஒருமனப்பட்ட ஜெபத்துடனும் புதிய மாதத்தைத் தொடங்குதல்.",
        scripture: "2 கொரிந்தியர் 1:20",
      },
      {
        id: "good-part-prayer-live",
        title: "நல்ல பங்கு ஜெப நேரம்",
        categoryKey: "prayerWorship",
        speaker: "சகோ. காத்தரின் பிலிப் & சீபர்ட் பிலிப்",
        description: "ஆவிக்குரிய புதுப்பித்தல், சுகம் மற்றும் குடும்பங்களுக்காக ஜெபிக்கும் நேரலை.",
        scripture: "லூக்கா 10:42",
      },
      {
        id: "worship-series",
        title: "ஆராதனை & துதித் தொடர்",
        categoryKey: "prayerWorship",
        speaker: "நல்ல பங்கு சேனல்",
        description: "இயேசுவின் சமூகத்திற்குள் இதயங்களை நடத்தும் பயபக்தியான ஆராதனைப் பாடல்கள்.",
        scripture: "சங்கீதம் 27:4",
      },
      {
        id: "motivational-devotionals",
        title: "ஊக்கமளிக்கும் தியானங்கள்",
        categoryKey: "wordDevotionals",
        speaker: "சகோ. காத்தரின் பிலிப்",
        description: "அன்றாட கிறிஸ்தவ வாழ்விற்கு பலமும் தைரியமும் தரும் சிறிய வேதாகம சிந்தனைகள்.",
        scripture: "யோசுவா 1:9",
      },
      {
        id: "special-prayer-broadcasts",
        title: "சிறப்பு ஜெப ஒளிபரப்புகள்",
        categoryKey: "specialBroadcasts",
        speaker: "சகோ. காத்தரின் பிலிப் & சீபர்ட் பிலிப்",
        description: "உபவாசம் மற்றும் விசேஷ ஜெபக் காலங்களில் நடத்தப்படும் சிறப்பு ஊழிய ஒளிபரப்புகள்.",
        scripture: "எரேமியா 33:3",
      },
      {
        id: "facebook-devotional-updates",
        title: "தினசரி வசனம் & ஊழிய அறிவிப்புகள்",
        categoryKey: "wordDevotionals",
        speaker: "இயேசு நல்ல பங்கு ஊழியங்கள்",
        description: "தினசரி உற்சாகம் மற்றும் ஜெப நினைவூட்டல்களுக்கு Facebook பக்கத்தைப் பின்தொடரவும்.",
        scripture: "சங்கீதம் 119:105",
      },
    ],
  },

  hi: {
    ministry: {
      name: "यीशु अच्छा भाग सेवकाई",
      shortName: "JGPM",
      channelName: "गुड पार्ट चैनल",
      location: "चेन्नई, भारत",
      scriptureText:
        "परन्तु एक ही बात अवश्य है, और मरियम ने उस उत्तम भाग को चुन लिया है, जो उस से छीना न जाएगा।",
      scriptureRef: "लूका 10:42",
      dailyPrayerTime: "प्रतिदिन • सुबह 11:00 – दोपहर 12:00 (IST)",
      dailyPrayerPlatform: "Google Meet द्वारा ऑनलाइन",
    },
    nav: {
      home: "मुख्य पृष्ठ",
      about: "हमारे बारे में",
      programs: "कार्यक्रम",
      contact: "संपर्क",
      donation: "दान",
      prayerRequest: "प्रार्थना निवेदन",
      ministries: "सेवकाई",
      media: "संदेश",
      gallery: "गैलरी",
      prayer: "प्रार्थना और समय",
      joinPrayer: "दैनिक प्रार्थना में जुड़ें",
      joinPrayerMobile: "दैनिक प्रार्थना (सुबह 11 बजे)",
    },
    donation: {
      eyebrow: "सहायता और दान",
      title: "सेवकाई में सहभागी बनें",
      desc: "आपकी प्रार्थनाएँ और उदार सहयोग दैनिक ऑनलाइन प्रार्थना सभाओं और आराधना प्रसारण को जारी रखने में मदद करते हैं।",
      cardTitle: "प्रसन्नता से दें",
      cardDesc: "सेवकाई में सहयोग या दान विवरण के लिए कृपया फोन या ईमेल द्वारा सीधे संपर्क करें।",
      scripture: "हर एक जन जैसा मन में ठाने वैसा ही दान करे; न कुढ़कुढ़ा के, और न दबाव से, क्योंकि परमेश्वर हर्ष से देनेवाले से प्रेम रखता है।",
      scriptureRef: "2 कुरिन्थियों 9:7",
      waysTitle: "सहयोग करने के तरीके",
      ways: [
        { title: "फोन और सहायता", detail: "सीधे विवरण के लिए +91 9790933878 पर कॉल या संदेश भेजें।" },
        { title: "ईमेल पूछताछ", detail: "jesusgoodpart@gmail.com पर ईमेल भेजें।" },
        { title: "प्रार्थना और साझा करें", detail: "दैनिक प्रार्थना में जुड़ें और गुड पार्ट चैनल के संदेश साझा करें।" },
      ],
      contactBtn: "विवरण के लिए संपर्क करें",
    },
    splash: {
      "/": {
        eyebrow: "स्वागत है",
        title: "यीशु अच्छा भाग सेवकाई",
        subtitle: "लूका 10:42",
      },
      "/about": {
        eyebrow: "सेवकाई के बारे में",
        title: "उस उत्तम भाग को चुनना",
        subtitle: "लूका 10:42 • बुलाहट और नेतृत्व",
      },
      "/about/katherine-philip": {
        eyebrow: "सेवकाई नेतृत्व",
        title: "बहन कैथरीन फिलिप",
        subtitle: "सेवकाई प्रमुख और वक्ता",
      },
      "/about/siebert-philip": {
        eyebrow: "सेवकाई नेतृत्व",
        title: "सीबर्ट फिलिप",
        subtitle: "सेवकाई प्रमुख और प्रसारण समन्वयक",
      },
      "/programs": {
        eyebrow: "कार्यक्रम",
        title: "प्रार्थना, वचन और आराधना",
        subtitle: "दैनिक संगति और प्रसारण",
      },
      "/donation": {
        eyebrow: "सहायता और दान",
        title: "सेवकाई दान",
        subtitle: "प्रार्थना और प्रसारण में सहभागिता",
      },
      "/ministries": {
        eyebrow: "हमारी सेवकाई",
        title: "प्रार्थना, वचन और आराधना",
        subtitle: "दैनिक संगति और प्रसारण",
      },
      "/media": {
        eyebrow: "गुड पार्ट चैनल",
        title: "मीडिया और संदेश",
        subtitle: "आराधना, भक्ति और मासिक प्रतिज्ञा",
      },
      "/gallery": {
        eyebrow: "सेवकाई गैलरी",
        title: "संगति के पल",
        subtitle: "खींचें, स्क्रॉल करें और देखें",
      },
      "/prayer": {
        eyebrow: "प्रार्थना और समय",
        title: "गुड पार्ट प्रार्थना समय",
        subtitle: "प्रतिदिन • सुबह 11:00 – दोपहर 12:00",
      },
      "/contact": {
        eyebrow: "संपर्क करें",
        title: "संपर्क और संगति",
        subtitle: "प्रार्थना सहायता और जुड़ाव",
      },
    },
    home: {
      heroDesc:
        "चेन्नई, भारत से संचालित एक ऑनलाइन मसीही सेवकाई — जो प्रतिदिन सामूहिक प्रार्थना, मसीह-केंद्रित आराधना, मासिक प्रतिज्ञा वचन और बाइबल आधारित संदेशों के लिए समर्पित है।",
      joinPrayerBtn: "दैनिक प्रार्थना में जुड़ें",
      exploreMessagesBtn: "संदेश देखें",
      scriptureCardEyebrow: "हमारा बाइबल आधार",
      prayerCardTitle: "गुड पार्ट प्रार्थना समय",
      quickDailyLabel: "दैनिक प्रार्थना सभा",
      quickDailyValue: "सुबह 11:00 – दोपहर 12:00 IST (Google Meet)",
      quickBaseLabel: "सेवकाई केंद्र",
      quickBaseValue: "चेन्नई, भारत • विश्वव्यापी ऑनलाइन",
      quickPhoneLabel: "प्रार्थना और सहायता नंबर",
      aboutEyebrow: "सेवकाई के बारे में",
      aboutTitle: "“यीशु अच्छा भाग” क्यों?",
      aboutDesc:
        "लूका 10:38–42 से प्रेरित, जहाँ मार्था अनेक कामों में व्यस्त थी और मरियम प्रभु के चरणों में बैठकर उनका वचन सुन रही थी — हमारी सेवकाई विश्वासियों को यीशु के साथ शांत संगति में लौटने के लिए बुलाती है।",
      aboutBodyPrefix: "चेन्नई, भारत से",
      aboutBodySuffix:
        "के माध्यम से हम प्रतिदिन ऑनलाइन प्रार्थना सभाएँ, मासिक प्रतिज्ञा वचन और आराधना प्रसारित करते हैं।",
      aboutBtn: "हमारी कहानी और विश्वास पढ़ें",
      leaderBadge: "सेवकाई नेतृत्व",
      whatWeDoEyebrow: "हम क्या करते हैं",
      whatWeDoTitle: "प्रार्थना, वचन और आराधना द्वारा सेवा",
      whatWeDoDesc:
        "हर सभा और प्रसारण विश्वासियों को जीवन की भागदौड़ से रुककर मसीह में उत्तम भाग चुनने में मदद करता है।",
      viewAllPrograms: "सभी सेवकाई कार्यक्रम देखें",
      mediaEyebrow: "गुड पार्ट चैनल",
      mediaTitle: "संदेश, आराधना और मासिक प्रतिज्ञाएँ",
      mediaDesc:
        "YouTube पर प्रसारित और Facebook संगति के साथ साझा किए जाने वाले हमारे प्रमुख संदेश देखें।",
      watchYoutube: "YouTube पर देखें",
      browseMediaBtn: "सभी मीडिया श्रृंखला देखें",
      visitChannelBtn: "गुड पार्ट चैनल पर जाएँ",
      ctaEyebrow: "प्रार्थना में हमारे साथ चलें",
      ctaTitle: "प्रार्थना की आवश्यकता है या दैनिक संगति में जुड़ना चाहते हैं?",
      ctaDesc:
        "फोन, ईमेल या सोशल मीडिया के माध्यम से संपर्क करें। हमें आपके साथ प्रार्थना करने में खुशी होगी।",
      submitPrayerBtn: "प्रार्थना निवेदन भेजें",
      followFbBtn: "Facebook पर जुड़ें",
    },
    about: {
      eyebrow: "सेवकाई के बारे में",
      title: "उस उत्तम भाग को चुनना",
      desc: "लूका 10:42 के वचन पर आधारित, चेन्नई, भारत से संचालित मसीही ऑनलाइन सेवकाई।",
      storyHeading: "हमारी बुलाहट और शुरुआत",
      storyP1:
        "लूका के सुसमाचार में, यीशु मार्था और मरियम के घर गए। जब मार्था कई तैयारियों में व्यस्त थी, मरियम प्रभु के चरणों में बैठकर वचन सुनती रही। यीशु ने कहा: 'एक ही बात अवश्य है, और मरियम ने उस उत्तम भाग को चुन लिया है।'",
      storyP2:
        "यीशु अच्छा भाग सेवकाई (JGPM) — गुड पार्ट चैनल के माध्यम से — आज की व्यस्त दुनिया में हर दिन ऑनलाइन प्रार्थना, आराधना और पवित्रशास्त्र से प्रोत्साहन लेकर आती है।",
      servingBadge: "चेन्नई, भारत से हर घर तक सेवा",
      anchorLabel: "मुख्य वचन",
      beliefsEyebrow: "हमारा मार्गदर्शन",
      beliefsTitle: "विश्वास और संगति के मुख्य स्तंभ",
      leadersEyebrow: "सेवकाई नेतृत्व",
      leadersTitle: "संगति का नेतृत्व करने वाले सेवक",
      leadersDesc: "प्रतिदिन की प्रार्थना, आराधना प्रसारण और मासिक प्रतिज्ञा संदेशों की निष्ठा से सेवा करते हुए।",
      joinFellowshipBtn: "दैनिक प्रार्थना संगति में जुड़ें",
    },
    ministries: {
      eyebrow: "हमारी सेवकाई",
      title: "आराधना, प्रार्थना और वचन के कार्य",
      desc: "हर कार्यक्रम मसीह के साथ स्थिर और आनंदमय जीवन को बढ़ाने के लिए बनाया गया है।",
      platformLabel: "माध्यम:",
      connectLink: "जुड़ें",
      outreachEyebrow: "डिजिटल सेवकाई",
      outreachTitle: "हर प्लेटफॉर्म पर जुड़े रहें",
      outreachDesc: "गुड पार्ट चैनल (YouTube) और Facebook पर हमारे प्रसारण और दैनिक वचन देखें।",
      youtubeBtn: "YouTube",
      facebookBtn: "Facebook",
    },
    media: {
      eyebrow: "गुड पार्ट चैनल",
      title: "संदेश, आराधना और प्रसारण",
      desc: "चेन्नई, भारत से प्रसारित शिक्षा श्रृंखला, आराधना और मासिक प्रतिज्ञा संदेश देखें।",
      categories: {
        all: "सभी",
        prayerWorship: "प्रार्थना और आराधना",
        wordDevotionals: "वचन और भक्ति",
        monthlyPromise: "मासिक प्रतिज्ञा",
        specialBroadcasts: "विशेष प्रसारण",
      },
      watchChannel: "गुड पार्ट चैनल पर देखें",
      viewFacebook: "Facebook पर देखें",
      bannerEyebrow: "आधिकारिक प्रसारण चैनल",
      bannerTitle: "लाइव स्ट्रीम के लिए Subscribe और Follow करें",
      bannerDesc: "पूर्ण संदेश, आराधना सत्र और दैनिक अपडेट सीधे YouTube और Facebook पर देखें।",
      youtubeBtn: "YouTube चैनल",
      facebookBtn: "Facebook पेज",
    },
    gallery: {
      hint: "देखने के लिए खींचें, स्क्रॉल करें या किसी भी फ़्रेम पर क्लिक करें",
      photos: [
        {
          title: "जीवित वचन",
          caption: "मरियम ने उस उत्तम भाग को चुन लिया है, जो उस से छीना न जाएगा। — लूका 10:42",
        },
        {
          title: "आराधना और स्तुति",
          caption: "गुड पार्ट चैनल के माध्यम से आत्मा और सच्चाई से आराधना।",
        },
        {
          title: "पवित्र प्रकाश",
          caption: "दैनिक गुड पार्ट प्रार्थना समय — सुबह 11:00 से दोपहर 12:00 IST।",
        },
        {
          title: "दैनिक भक्ति",
          caption: "तेरा वचन मेरे पांव के लिये दीपक, और मेरे मार्ग के लिये उजियाला है। — भजन संहिता 119:105",
        },
        {
          title: "नई करुणा",
          caption: "हर नए महीने को आशा में स्थिर करने वाले मासिक प्रतिज्ञा वचन।",
        },
        {
          title: "संगति",
          caption: "घरों और देशों में प्रार्थना और प्रोत्साहन में एकजुट।",
        },
        {
          title: "प्रतिज्ञा वचन",
          caption: "परमेश्वर की जितनी प्रतिज्ञाएँ हैं, वे सब मसीह में 'हाँ' और 'आमीन' हैं। — 2 कुरिन्थियों 1:20",
        },
        {
          title: "सुखदाई जल",
          caption: "वह मुझे सुखदाई जल के झरने के पास ले चलता है। — भजन संहिता 23:2",
        },
      ],
    },
    prayer: {
      eyebrow: "प्रार्थना और समय",
      title: "गुड पार्ट प्रार्थना समय",
      desc: "प्रतिदिन ऑनलाइन जुड़ें जब हम प्रार्थना, आराधना और वचन में प्रभु को खोजते हैं।",
      dailyBadge: "दैनिक सभा",
      dailyDesc:
        "प्रतिदिन Google Meet के माध्यम से आयोजित। आज की सभा का लिंक प्राप्त करने के लिए फोन या ईमेल द्वारा संपर्क करें।",
      requestLinkLabel: "मीटिंग लिंक / प्रार्थना हेल्पलाइन",
      scheduleHeading: "सेवकाई समय-सारणी",
      scheduleSub: "नियमित प्रार्थना और प्रसारण समय (IST)।",
      formTitle: "प्रार्थना निवेदन भेजें",
      formSub: "हमारी टीम गुड पार्ट प्रार्थना समय में हर निवेदन के लिए प्रार्थना करती है।",
      nameLabel: "आपका नाम",
      namePlaceholder: "उदा., हन्ना",
      contactLabel: "फोन या ईमेल (वैकल्पिक)",
      contactPlaceholder: "+91 ... या ईमेल",
      focusLabel: "प्रार्थना विषय",
      focusOptions: [
        "परिवार और चंगाई",
        "आत्मिक उन्नति और मार्गदर्शन",
        "धन्यवाद और गवाही",
        "आशीष और शांति",
        "अन्य निवेदन",
      ],
      messageLabel: "हम आपके लिए कैसे प्रार्थना करें?",
      messagePlaceholder: "अपनी प्रार्थना आवश्यकता लिखें...",
      submitBtn: "प्रार्थना निवेदन तैयार करें",
      preparedTitle: "प्रार्थना निवेदन तैयार है",
      preparedDesc:
        "धन्यवाद। आप तैयार निवेदन को सीधे अपने ईमेल ऐप से भेज सकते हैं या हमारे प्रार्थना नंबर पर कॉल कर सकते हैं।",
      sendEmailBtn: "ईमेल ऐप से भेजें",
      callBtn: "कॉल करें",
      anotherBtn: "एक और प्रार्थना निवेदन लिखें",
    },
    contact: {
      eyebrow: "संपर्क करें",
      title: "हमारी सेवकाई से जुड़ें",
      desc: "प्रार्थना सहायता, दैनिक Google Meet लिंक या प्रसारण संबंधी जानकारी के लिए हमसे संपर्क करें।",
      directHeading: "सीधा संपर्क",
      phoneLabel: "फोन और प्रार्थना लाइन",
      emailLabel: "ईमेल",
      locationLabel: "स्थान",
      hoursLabel: "दैनिक प्रार्थना समय",
      followHeading: "ऑनलाइन जुड़ें",
      followDesc: "दैनिक वचन और लाइव प्रसारण की जानकारी के लिए जुड़े रहें।",
      fbLabel: "Facebook — यीशु अच्छा भाग सेवकाई",
      ytLabel: "YouTube — गुड पार्ट चैनल",
      visitLabel: "देखें",
      formTitle: "संदेश भेजें",
      formSub: "दैनिक Google Meet प्रार्थना लिंक, संगति या सहायता के लिए लिखें।",
      nameLabel: "पूरा नाम",
      namePlaceholder: "आपका नाम",
      emailInputLabel: "ईमेल पता",
      subjectLabel: "विषय",
      defaultSubject: "संगति और सेवकाई पूछताछ",
      messageLabel: "संदेश",
      messagePlaceholder: "अपना संदेश लिखें...",
      submitBtn: "संदेश तैयार करें",
      readyTitle: "संदेश भेजने के लिए तैयार",
      readyDesc: "संपर्क करने के लिए धन्यवाद। अपना संदेश भेजने के लिए नीचे ईमेल ऐप खोलें।",
      openEmailBtn: "ईमेल ऐप खोलें",
      editBtn: "संदेश संपादित करें",
    },
    footer: {
      navHeading: "नेविगेशन",
      fellowshipHeading: "संगति और प्रसारण",
      prayerTitle: "गुड पार्ट प्रार्थना समय",
      contactHeading: "संपर्क और प्रार्थना सहायता",
      rights: "सर्वाधिकार सुरक्षित।",
      rootedIn: "लूका 10:42 • चेन्नई, भारत",
    },
    pillars: [
      {
        id: "good-part-prayer",
        title: "गुड पार्ट प्रार्थना समय",
        subtitle: "दैनिक ऑनलाइन संगति",
        description: "एकता में मध्यस्थता, धन्यवाद और प्रभु की प्रतीक्षा करने का समर्पित दैनिक एक घंटा।",
        schedule: "प्रतिदिन, सुबह 11:00 – 12:00 IST",
        platform: "Google Meet",
      },
      {
        id: "good-part-channel",
        title: "गुड पार्ट चैनल",
        subtitle: "YouTube प्रसारण और आराधना",
        description: "चेन्नई से विश्व भर के घरों तक मसीह-केंद्रित संदेश, आराधना और भक्ति का प्रसारण।",
        schedule: "साप्ताहिक और विशेष प्रसारण",
        platform: "YouTube (@Jesusgoodpartministries)",
      },
      {
        id: "monthly-promise",
        title: "मासिक प्रतिज्ञा वचन",
        subtitle: "बाइबल मार्गदर्शन और आशा",
        description: "हर महीने की शुरुआत विश्वास, शांति और आज्ञाकारिता में स्थिर करने वाले प्रतिज्ञा वचन के साथ।",
        schedule: "हर महीने की 1 तारीख",
        platform: "YouTube और Facebook",
      },
      {
        id: "facebook-community",
        title: "ऑनलाइन समुदाय देखभाल",
        subtitle: "भक्ति और प्रार्थना सहायता",
        description: "परिवारों और व्यक्तियों के लिए दैनिक प्रोत्साहन, अपडेट और व्यक्तिगत प्रार्थना सहायता।",
        schedule: "निरंतर संगति",
        platform: "Facebook और सीधा संपर्क",
      },
    ],
    leaders: [
      {
        name: "बहन कैथरीन फिलिप",
        role: "सेवकाई प्रमुख और वक्ता",
        bio: "दैनिक प्रार्थना सभाओं का नेतृत्व करती हैं, मासिक प्रतिज्ञा वचन साझा करती हैं और गुड पार्ट चैनल पर संदेश देती हैं।",
      },
      {
        name: "सीबर्ट फिलिप",
        role: "सेवकाई प्रमुख और प्रसारण समन्वयक",
        bio: "बहन कैथरीन फिलिप के साथ आराधना, प्रार्थना प्रसारण और ऑनलाइन संगति की सेवा करते हैं।",
      },
    ],
    beliefs: [
      {
        title: "मसीह केंद्र में",
        description: "लूका 10:42 में मरियम की तरह, यीशु के चरणों में बैठकर उनका वचन सुनना ही सबसे आवश्यक प्राथमिकता है।",
      },
      {
        title: "दैनिक प्रार्थना की सामर्थ्य",
        description: "हम विश्वास करते हैं कि एक मन से की गई दैनिक प्रार्थना शांति, मार्गदर्शन और परिवर्तन लाती है।",
      },
      {
        title: "परमेश्वर का जीवित वचन",
        description: "गुड पार्ट चैनल पर साझा किए जाने वाले हर संदेश और प्रतिज्ञा का आधार पवित्रशास्त्र है।",
      },
      {
        title: "सुलभ वैश्विक संगति",
        description: "चेन्नई से डिजिटल प्रसारण और ऑनलाइन प्रार्थना कक्षों के माध्यम से हर जगह विश्वासियों को जोड़ना।",
      },
    ],
    scheduleItems: [
      {
        day: "सोमवार – रविवार (प्रतिदिन)",
        time: "सुबह 11:00 – दोपहर 12:00 IST",
        title: "गुड पार्ट प्रार्थना समय",
        channel: "Google Meet",
        notes: "मध्यस्थता, वचन पठन और आत्मिक उन्नति के लिए खुली दैनिक ऑनलाइन सभा।",
      },
      {
        day: "हर महीने की 1 तारीख",
        time: "सुबह का प्रसारण",
        title: "मासिक प्रतिज्ञा वचन",
        channel: "YouTube और Facebook",
        notes: "नए महीने के लिए प्रतिज्ञा वचन और विशेष प्रार्थना।",
      },
      {
        day: "साप्ताहिक",
        time: "निर्धारित लाइव स्ट्रीम",
        title: "वचन और आराधना श्रृंखला",
        channel: "गुड पार्ट चैनल (YouTube)",
        notes: "मसीही संदेश, आराधना सत्र और प्रेरक भक्ति।",
      },
    ],
    mediaItems: [
      {
        id: "monthly-promise-series",
        title: "मासिक प्रतिज्ञा वचन और प्रार्थना",
        categoryKey: "monthlyPromise",
        speaker: "बहन कैथरीन फिलिप",
        description: "वचन और सामूहिक प्रार्थना के साथ परमेश्वर की प्रतिज्ञाओं में हर नए महीने की शुरुआत।",
        scripture: "2 कुरिन्थियों 1:20",
      },
      {
        id: "good-part-prayer-live",
        title: "गुड पार्ट प्रार्थना समय",
        categoryKey: "prayerWorship",
        speaker: "बहन कैथरीन फिलिप और सीबर्ट फिलिप",
        description: "आत्मिक नवीनीकरण, चंगाई और परिवारों के लिए मध्यस्थता पर केंद्रित लाइव प्रार्थना।",
        scripture: "लूका 10:42",
      },
      {
        id: "worship-series",
        title: "आराधना और स्तुति श्रृंखला",
        categoryKey: "prayerWorship",
        speaker: "गुड पार्ट चैनल",
        description: "यीशु की उपस्थिति के करीब लाने वाले भक्तिपूर्ण आराधना गीत और प्रार्थना के पल।",
        scripture: "भजन संहिता 27:4",
      },
      {
        id: "motivational-devotionals",
        title: "प्रेरक भक्ति संदेश",
        categoryKey: "wordDevotionals",
        speaker: "बहन कैथरीन फिलिप",
        description: "दैनिक मसीही जीवन के लिए बल, साहस और स्पष्टता देने वाले संक्षिप्त बाइबल चिंतन।",
        scripture: "यहोशू 1:9",
      },
      {
        id: "special-prayer-broadcasts",
        title: "विशेष प्रार्थना प्रसारण",
        categoryKey: "specialBroadcasts",
        speaker: "बहन कैथरीन फिलिप और सीबर्ट फिलिप",
        description: "उपवास, मध्यस्थता और विशेष आत्मिक आवश्यकताओं के समय विस्तारित प्रार्थना सत्र।",
        scripture: "यिर्मयाह 33:3",
      },
      {
        id: "facebook-devotional-updates",
        title: "दैनिक वचन और सेवकाई अपडेट",
        categoryKey: "wordDevotionals",
        speaker: "यीशु अच्छा भाग सेवकाई",
        description: "दैनिक प्रोत्साहन और प्रार्थना सूचनाओं के लिए हमारे Facebook पेज से जुड़ें।",
        scripture: "भजन संहिता 119:105",
      },
    ],
  },
};
