import type { SVGProps, ComponentType } from "react";
import { WifiOff, BookOpen, Highlighter, CalendarCheck, RefreshCw, SunMoon, type LucideProps } from "lucide-react";
import type { FeatureIcon } from "@/i18n/types";

type IconProps = SVGProps<SVGSVGElement>;

const featureIcons: Record<FeatureIcon, ComponentType<LucideProps>> = {
  offline: WifiOff,
  book: BookOpen,
  highlight: Highlighter,
  plans: CalendarCheck,
  sync: RefreshCw,
  themes: SunMoon,
};

export function FeatureGlyph({ name, ...props }: { name: FeatureIcon } & LucideProps) {
  const Glyph = featureIcons[name];
  return <Glyph strokeWidth={1.8} {...props} />;
}

/** Apple's logo glyph, same mark as the app's BrandIcons.tsx AppleIcon. */
export function AppleGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 384 512" fill="currentColor" {...props}>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5c0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

/** Google Play's official "flag" mark. Colors are fixed by brand guidelines; `tone` only softens them for dark surfaces. */
export function GooglePlayGlyph({
  tone = "color",
  ...props
}: { tone?: "color" | "cream" } & IconProps) {
  const palette =
    tone === "cream"
      ? { blue: "#2E7BC7", green: "#2E8B57", yellow: "#C79118", red: "#B33636" }
      : { blue: "#00D2FF", green: "#00F076", yellow: "#FFD24D", red: "#FF4B55" };
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924z" fill={palette.blue} />
      <path d="M13.544 10.989l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973z" fill={palette.green} />
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594z" fill={palette.yellow} />
      <path d="M13.544 13.056l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" fill={palette.red} />
    </svg>
  );
}

export function InstagramGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

export function XGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.9l-4.9-6.4L5.1 22H1.84l8.02-9.17L1.5 2h7.08l4.43 5.86L18.244 2Zm-1.21 18h1.8L7.03 3.9H5.1L17.034 20Z" />
    </svg>
  );
}

export function PlusGlyph(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
