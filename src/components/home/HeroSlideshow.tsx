"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function HeroSlideshow({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || images.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % images.length), 5000);
    return () => clearInterval(timer);
  }, [isPaused, images.length]);

  return (
    <>
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          preload={index === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${index === active % images.length ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {/* Darkens the photo so the words stay readable on any picture. */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
      {images.length > 1 && (
        <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center">
          {images.map((src, index) => (
            <button key={src} type="button" aria-label={`Show photo ${index + 1}`} aria-pressed={index === active % images.length} onClick={() => { setActive(index); setIsPaused(true); }} className="group p-2">
              <span className="block size-2.5 rounded-full bg-white/50 group-aria-pressed:bg-white" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
