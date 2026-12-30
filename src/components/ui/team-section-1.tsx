"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface TeamSocialLink {
  icon: React.ElementType;
  href: string;
  label?: string;
}

export interface TeamMember {
  name: string;
  designation: string;
  imageSrc: string;
  imageClassName?: string;
  href?: string;
  socialLinks?: TeamSocialLink[];
}

export interface TeamSectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title: string;
  description: string;
  members: TeamMember[];
  registerLink?: string;
  registerLabel?: string;
  logo?: React.ReactNode;
  websiteLabel?: string;
  socialLinksMain?: TeamSocialLink[];
}

export const TeamSection = React.forwardRef<HTMLElement, TeamSectionProps>(
  (
    {
      eyebrow = "ABOUT THE MINISTRY",
      title,
      description,
      members,
      registerLink,
      registerLabel = "Join Daily Prayer",
      logo,
      websiteLabel,
      socialLinksMain,
      className,
      ...props
    },
    ref
  ) => {
    const cardTints = ["#fef3f1", "#f9f9f8", "#e6f3fe"];

    return (
      <section
        ref={ref}
        className={cn(
          "relative w-full overflow-hidden bg-white py-16 md:py-24",
          className
        )}
        {...props}
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center justify-center gap-10 px-4 text-center sm:px-6 lg:px-10">
          {/* Subtle Background Grid */}
          <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.04]">
            <svg className="h-full w-full" fill="none" aria-hidden="true">
              <defs>
                <pattern
                  id="team-grid"
                  x="0"
                  y="0"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M24 0L0 0 0 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.7"
                    className="text-[#0d0d0d]"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#team-grid)" />
            </svg>
          </div>

          {/* Header Section */}
          <div className="relative z-10 flex w-full flex-col items-center justify-between gap-6 md:flex-row md:items-start md:text-left lg:gap-10">
            <div className="grid gap-3 text-center md:text-left">
              <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#0d0d0d] sm:text-5xl md:text-6xl">
                <span className="mb-2 block font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#0075de] sm:text-sm">
                  {eyebrow}
                </span>
                {title}
              </h2>
              <p className="max-w-[740px] text-base leading-relaxed text-[#615d59] md:text-lg">
                {description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-4 md:items-end">
              {logo && (
                <div className="font-serif text-2xl font-bold text-[#0d0d0d]">
                  {logo}
                </div>
              )}
              {registerLink && (
                <Link
                  href={registerLink}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-black px-7 text-sm font-medium text-white shadow-sm transition-colors hover:bg-black/75"
                >
                  {registerLabel}
                </Link>
              )}
            </div>
          </div>

          {/* Main Social Links */}
          {socialLinksMain && socialLinksMain.length > 0 && (
            <div className="relative z-10 flex w-full flex-wrap items-center justify-center gap-4 py-2">
              {socialLinksMain.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={link.label}
                  className="text-[#615d59] transition-colors hover:text-[#0075de]"
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
              {websiteLabel && (
                <span className="text-sm font-medium text-[#615d59]">
                  {websiteLabel}
                </span>
              )}
            </div>
          )}

          {/* Team Members Grid — Full Width, No Borders, Larger Size */}
          <div className="relative z-10 grid w-full grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {members.map((member, index) => {
              const cardContent = (
                <div
                  className="group relative flex min-h-[380px] h-full flex-col items-center justify-end overflow-hidden rounded-2xl p-8 text-center transition-all duration-300 ease-in-out hover:scale-[1.01] sm:min-h-[440px] sm:p-10"
                  style={{
                    backgroundColor: cardTints[index % cardTints.length],
                    color: "#0d0d0d",
                  }}
                >
                  {/* Background wave animation */}
                  <div
                    className="absolute right-0 bottom-0 left-0 h-1/2 origin-bottom scale-y-0 transform rounded-t-full bg-gradient-to-t from-black/10 to-transparent transition-transform duration-500 ease-out group-hover:scale-y-100"
                    style={{ transitionDelay: `${index * 50}ms` }}
                  />

                  {/* Member Image */}
                  <div
                    className="relative z-10 h-44 w-44 overflow-hidden rounded-full bg-white/60 transition-all duration-500 ease-out group-hover:scale-105 sm:h-52 sm:w-52"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.imageSrc}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110",
                        member.imageClassName
                      )}
                    />
                  </div>

                  <h3 className="relative z-10 mt-6 font-serif text-3xl font-semibold text-[#0d0d0d] sm:text-4xl">
                    {member.name}
                  </h3>
                  <p className="relative z-10 mt-2 text-base text-[#615d59] sm:text-lg">
                    {member.designation}
                  </p>

                  {member.socialLinks && member.socialLinks.length > 0 && (
                    <div className="relative z-10 mt-4 flex gap-3 opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100">
                      {member.socialLinks.map((link, linkIndex) => (
                        <a
                          key={linkIndex}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#615d59] transition-colors hover:text-[#0075de]"
                        >
                          <link.icon className="h-5 w-5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );

              return member.href ? (
                <Link key={member.name} href={member.href} className="block h-full">
                  {cardContent}
                </Link>
              ) : (
                <div key={member.name} className="h-full">
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);

TeamSection.displayName = "TeamSection";
export default TeamSection;
