export const GALLERY_IMAGES: string[] = Array.from(
  { length: 50 },
  (_, i) => `/gallery/${String(i + 1).padStart(2, "0")}.jpg`
);

// Use clean full-frame photos (skipping 01.jpg which has a black bottom bar in the source file)
export const ZOOM_PARALLAX_IMAGES = [
  "/gallery/02.jpg",
  "/gallery/03.jpg",
  "/gallery/06.jpg",
  "/gallery/08.jpg",
  "/gallery/09.jpg",
  "/gallery/10.jpg",
  "/gallery/11.jpg",
].map((src) => ({
  src,
  alt: "",
}));
