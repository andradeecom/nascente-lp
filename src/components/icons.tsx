import {
  CloudSlash,
  BookOpen,
  Highlighter,
  CalendarCheck,
  ArrowsClockwise,
  SunHorizon,
  InstagramLogo,
  XLogo
} from "./phosphor";
import type { FeatureIcon } from "@/i18n/types";
import type { SVGProps } from "react";
const featureIcons = {
  offline: CloudSlash,
  book: BookOpen,
  highlight: Highlighter,
  plans: CalendarCheck,
  sync: ArrowsClockwise,
  themes: SunHorizon
} satisfies Record<FeatureIcon, typeof CloudSlash>;
export function FeatureGlyph({ name, ...props }: { name: FeatureIcon } & SVGProps<SVGSVGElement>) {
  const Icon = featureIcons[name];
  return <Icon {...props} />;
}
export const InstagramGlyph = InstagramLogo;
export const XGlyph = XLogo;
export function AppleGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 384 512" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.6-19.7C62.7 141.2 3 184.8 3 273.5c0 26.2 4.8 53.3 14.4 81.2C30.2 391.4 76.4 481.3 124.6 479.8c25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.7-.7 90.5-82.4 102.7-119.2-64.3-30.3-60.8-90.1-60.8-91.9zM262.1 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-51.9 16.4-67.8 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26 .3 49.7-13.1 69.4-34.3z" />
    </svg>
  );
}
