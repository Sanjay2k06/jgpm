"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

interface ImageItem {
  src: string;
  alt?: string;
}

interface ZoomParallaxProps {
  /** Array of images to be displayed in the parallax effect (max 7 images) */
  images: ImageItem[];
}

export function ZoomParallax({ images }: ZoomParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 3.2]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 4.2]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 5.2]);
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 6.5]);
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 7.5]);

  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  // Responsive edge-to-edge collage positions across mobile and desktop
  const slotClasses = [
    "[&>div]:!h-[26vh] [&>div]:!w-[52vw] md:[&>div]:!h-[34vh] md:[&>div]:!w-[34vw]",
    "[&>div]:!-top-[28vh] [&>div]:!left-[4vw] [&>div]:!h-[24vh] [&>div]:!w-[54vw] md:[&>div]:!-top-[34vh] md:[&>div]:!h-[32vh] md:[&>div]:!w-[44vw]",
    "[&>div]:!-top-[12vh] [&>div]:!-left-[30vw] [&>div]:!h-[42vh] [&>div]:!w-[40vw] md:[&>div]:!-top-[14vh] md:[&>div]:!-left-[33vw] md:[&>div]:!h-[62vh] md:[&>div]:!w-[30vw]",
    "[&>div]:!top-[4vh] [&>div]:!left-[32vw] [&>div]:!h-[28vh] [&>div]:!w-[40vw] md:[&>div]:!top-[2vh] md:[&>div]:!left-[34vw] md:[&>div]:!h-[36vh] md:[&>div]:!w-[30vw]",
    "[&>div]:!top-[28vh] [&>div]:!left-[4vw] [&>div]:!h-[24vh] [&>div]:!w-[42vw] md:[&>div]:!top-[34vh] md:[&>div]:!h-[30vh] md:[&>div]:!w-[30vw]",
    "[&>div]:!top-[28vh] [&>div]:!-left-[28vw] [&>div]:!h-[24vh] [&>div]:!w-[44vw] md:[&>div]:!top-[34vh] md:[&>div]:!-left-[31vw] md:[&>div]:!h-[30vh] md:[&>div]:!w-[36vw]",
    "[&>div]:!top-[27vh] [&>div]:!left-[32vw] [&>div]:!h-[22vh] [&>div]:!w-[36vw] md:[&>div]:!top-[33vh] md:[&>div]:!left-[34vw] md:[&>div]:!h-[28vh] md:[&>div]:!w-[28vw]",
  ];

  return (
    <div ref={container} className="relative h-[260vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {images.map(({ src, alt }, index) => {
          const scale = scales[index % scales.length];

          return (
            <motion.div
              key={src + index}
              style={{ scale }}
              className={`absolute top-0 flex h-full w-full items-center justify-center ${
                slotClasses[index] ?? ""
              }`}
            >
              <div className="relative h-[34vh] w-[34vw] overflow-hidden rounded-xl shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt || ""}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default ZoomParallax;
