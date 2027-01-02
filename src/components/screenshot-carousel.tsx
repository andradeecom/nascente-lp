"use client";

import { useState } from "react";
import type { LandingCopy } from "@/i18n/types";

const images = ["home", "bible", "plans", "study"] as const;
export function ScreenshotCarousel({ copy: t }: { copy: LandingCopy["carousel"] }) {
  const [selected, setSelected] = useState(0);
  return (
    <div className="lp-carousel">
      <div className="lp-carousel-controls">
        <p>{t.title}</p>
        <div className="lp-carousel-buttons" role="group" aria-label={t.title}>
          {t.slides.map((label, index) => (
            <button key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <figure className="lp-preview">
        <img
          className="lp-screenshot"
          src={`/images/${images[selected]}.webp`}
          srcSet={`/images/optimized/${images[selected]}-600.webp 600w, /images/${images[selected]}.webp 1170w`}
          sizes="(max-width: 767px) 280px, 300px"
          width={1170}
          height={2532}
          alt={t.descriptions[selected]}
          fetchPriority={selected === 0 ? "high" : "auto"}
        />
        <figcaption aria-live="polite">
          {t.slides[selected]} · {t.language}
        </figcaption>
      </figure>
    </div>
  );
}
