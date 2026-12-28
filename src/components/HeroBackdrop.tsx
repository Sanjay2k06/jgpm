"use client";

import { useEffect, useState } from "react";

const HERO_IMAGES = [
  "/gallery/02.jpg",
  "/gallery/16.jpg",
  "/gallery/30.jpg",
  "/gallery/38.jpg",
  "/gallery/43.jpg",
  "/gallery/45.jpg",
];

export function HeroBackdrop() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      {HERO_IMAGES.map((src, index) => (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={index === 0 ? "high" : "auto"}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_20%] transition-opacity duration-1000 ease-in-out ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}
