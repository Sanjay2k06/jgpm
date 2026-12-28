"use client";

import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PaperPlane } from "@/components/ui/paper-plane";
import { Timeline, type TimelineItem } from "@/components/ui/timeline-01";
import {
  CircularTestimonials,
  type Testimonial,
} from "@/components/ui/circular-testimonials";
import { SectionHeader } from "@/components/SectionHeader";
import { useLanguage } from "@/context/LanguageContext";

const SCHEDULE_IMAGES = ["/gallery/08.jpg", "/gallery/06.jpg", "/gallery/10.jpg"];

export function PrayerView() {
  const { t, lang } = useLanguage();

  const testimoniesHeading =
    lang === "ta"
      ? {
          eyebrow: "சாட்சிகள்",
          title: "ஜெபத்தின் வல்லமை",
          desc: "தினசரி நல்ல பங்கு ஜெப நேரத்தின் மூலம் தேவன் செய்த நன்மைகளைப் பகிர்கிறோம்.",
        }
      : lang === "hi"
        ? {
            eyebrow: "गवाहियाँ",
            title: "प्रार्थना के उत्तर और विश्वास",
            desc: "दैनिक गुड पार्ट प्रार्थना समय में जुड़े विश्वासियों की गवाहियाँ।",
          }
        : {
            eyebrow: "Praise Reports",
            title: "Answered Prayers & Testimonies",
            desc: "Stories of peace, healing, and renewed faith from our daily Good Part Prayer Time fellowship.",
          };

  const testimonials: Testimonial[] =
    lang === "ta"
      ? [
          {
            name: "சகோ. பிரியா & குடும்பம்",
            designation: "தினசரி ஜெப ஐக்கியம் • சென்னை",
            quote:
              "காலை 11 மணி நல்ல பங்கு ஜெப நேரத்தில் இணைந்த பிறகு எங்கள் குடும்பத்தில் சமாதானமும் தெளிவும் கிடைத்தது. ஒவ்வொரு நாளும் தேவ வசனத்தால் பலப்படுகிறோம்.",
            src: "/gallery/08.jpg",
          },
          {
            name: "சகோ. டேனியல் ராஜ்",
            designation: "நல்ல பங்கு சேனல் நேயர்",
            quote:
              "மாதாந்திர வாக்குத்தத்த வார்த்தைகள் கடினமான நேரங்களில் எங்களுக்குப் பெரிய நம்பிக்கையாக இருந்தன. உண்மையாக ஜெபிக்கும் இந்த ஊழியத்திற்காக நன்றி.",
            src: "/gallery/10.jpg",
          },
          {
            name: "சகோ. எஸ்தர் மேரி",
            designation: "ஆன்லைன் ஜெப பங்காளர்",
            quote:
              "சகோ. காத்தரின் பிலிப் மற்றும் சீபர்ட் பிலிப் நடத்தும் ஆராதனையும் ஜெபமும் எங்கள் இல்லத்திற்கு ஆசீர்வாதமாக உள்ளது.",
            src: "/gallery/06.jpg",
          },
        ]
      : lang === "hi"
        ? [
            {
              name: "बहन प्रिया और परिवार",
              designation: "दैनिक प्रार्थना संगति • चेन्नई",
              quote:
                "सुबह 11 बजे गुड पार्ट प्रार्थना समय में जुड़ने के बाद हमारे परिवार ने अद्भुत शांति और मार्गदर्शन पाया। हर दिन वचन से नया बल मिलता है।",
              src: "/gallery/08.jpg",
            },
            {
              name: "भाई डेनियल राज",
              designation: "गुड पार्ट चैनल श्रोता",
              quote:
                "मासिक प्रतिज्ञा वचनों ने कठिन समय में हमारे विश्वास को थामे रखा। निरंतर प्रार्थना करने वाली इस सेवकाई के लिए धन्यवाद।",
              src: "/gallery/10.jpg",
            },
            {
              name: "बहन एस्तेर मैरी",
              designation: "ऑनलाइन प्रार्थना सहभागी",
              quote:
                "बहन कैथरीन फिलिप और सीबर्ट फिलिप की अगुवाई में होने वाली आराधना और प्रार्थना हमारे घर के लिए बड़ी आशीष रही है।",
              src: "/gallery/06.jpg",
            },
          ]
        : [
            {
              name: "Priya & Family",
              designation: "Daily Prayer Fellowship • Chennai",
              quote:
                "Joining Good Part Prayer Time at 11:00 AM brought deep peace and direction to our home during a difficult season. We are strengthened every day by God's Word.",
              src: "/gallery/08.jpg",
            },
            {
              name: "Daniel Raj",
              designation: "Good Part Channel Member",
              quote:
                "The Monthly Promise Words shared by Sis. Katherine Philip anchored our faith when we needed hope most. Grateful for this faithful online ministry.",
              src: "/gallery/10.jpg",
            },
            {
              name: "Esther Mary",
              designation: "Online Prayer Partner",
              quote:
                "The worship and earnest intercession led by Sis. Katherine Philip and Siebert Philip have been a constant blessing to our entire family.",
              src: "/gallery/06.jpg",
            },
          ];

  const scheduleTimelineItems: TimelineItem[] = t.scheduleItems.map(
    (item, idx) => ({
      title: item.title,
      description: item.notes,
      date: item.day,
      channel: item.channel,
      time: item.time,
      image: SCHEDULE_IMAGES[idx] ?? SCHEDULE_IMAGES[0],
    })
  );

  return (
    <div>
      <PageHero
        eyebrow={t.prayer.eyebrow}
        title={t.prayer.title}
        description={t.prayer.desc}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Ministry Schedule (Timeline) + Prayer Request Form (PaperPlane) */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <h3 className="font-serif text-3xl font-semibold text-[var(--foreground)]">
                {t.prayer.scheduleHeading}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {t.prayer.scheduleSub}
              </p>
            </ScrollReveal>
            <div className="mt-8">
              <Timeline items={scheduleTimelineItems} />
            </div>
          </div>

          <ScrollReveal delay={120} className="flex flex-col lg:col-span-7">
            <div className="mb-6 text-center lg:text-left">
              <h3 className="font-serif text-3xl font-semibold text-[var(--foreground)]">
                {t.prayer.formTitle}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {t.prayer.formSub}
              </p>
            </div>
            <PaperPlane
              className="flex-1"
              to={t.ministry.shortName}
              placeholder={t.prayer.messagePlaceholder}
              sentTitle={
                lang === "ta"
                  ? "உங்கள் ஜெப விண்ணப்பம் அனுப்பப்பட்டது"
                  : lang === "hi"
                    ? "आपका प्रार्थना निवेदन भेज दिया गया है"
                    : "Your prayer request is in the air"
              }
              accent="#0a0a0a"
              watermark={false}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Circular Testimonials Section */}
      <section className="border-t border-[var(--border)] bg-[#f7f4ec]/55 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow={testimoniesHeading.eyebrow}
            title={testimoniesHeading.title}
            description={testimoniesHeading.desc}
          />
          <div className="mt-12">
            <CircularTestimonials
              testimonials={testimonials}
              autoplay
              colors={{
                name: "#0a0a0a",
                designation: "#525252",
                testimony: "#262626",
                arrowBackground: "#0a0a0a",
                arrowForeground: "#fffdf7",
                arrowHoverBackground: "#404040",
              }}
              fontSizes={{
                name: "clamp(2rem, 3vw, 2.75rem)",
                designation: "1.125rem",
                quote: "clamp(1.15rem, 1.5vw, 1.5rem)",
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
