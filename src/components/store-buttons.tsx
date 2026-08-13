import {
  AppleGlyph
  // GooglePlayGlyph
} from "./icons";
import type { Dictionary } from "@/i18n/types";

const APP_STORE_URL = process.env.EXPO_PUBLIC_APP_STORE_URL;

interface StoreButtonsProps {
  hero: Dictionary["hero"];
  variant?: "dark" | "cream";
  center?: boolean;
}

export function StoreButtons({ hero, variant = "dark", center = false }: StoreButtonsProps) {
  const isCream = variant === "cream";
  const base =
    "flex h-14 items-center gap-3 rounded-[14px] px-[22px] transition-transform outline-none hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const surface = isCream ? "bg-cream" : "bg-foreground";
  const textColor = isCream ? "text-foreground" : "text-background";
  const smallOpacity = isCream ? "opacity-60" : "opacity-70";

  return (
    <div className={`flex flex-wrap gap-[13px] ${center ? "justify-center" : ""}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${surface}`}
        aria-label={`${hero.appStoreSmall} ${hero.appStore}`}
      >
        <AppleGlyph width={22} height={22} className={textColor} />
        <span className="text-left leading-none">
          <span className={`block text-[10px] tracking-[0.3px] ${smallOpacity} ${textColor}`}>
            {hero.appStoreSmall}
          </span>
          <span className={`mt-[3px] block text-[18px] font-semibold ${textColor}`}>{hero.appStore}</span>
        </span>
      </a>

      {/* <a
        href="#baixar"
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${surface}`}
        aria-label={`${hero.googlePlaySmall} ${hero.googlePlay}`}
      >
        <GooglePlayGlyph tone={isCream ? "cream" : "color"} width={21} height={23} />
        <span className="text-left leading-none">
          <span className={`block text-[10px] tracking-[0.3px] ${smallOpacity} ${textColor}`}>
            {hero.googlePlaySmall}
          </span>
          <span className={`mt-[3px] block text-[18px] font-semibold ${textColor}`}>{hero.googlePlay}</span>
        </span>
      </a> */}
    </div>
  );
}
