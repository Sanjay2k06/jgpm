"use client";

import { useEffect, useState } from "react";

const HERO_IMAGES = [
  "/hero/01.jpg",
  "/hero/02.jpg",
  "/hero/03.jpg",
];

export function HeroBackdrop() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4500);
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
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_20%] transition-opacity duration-1000 ease-in-out ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}
