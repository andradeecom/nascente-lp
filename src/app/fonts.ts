import { Literata, Source_Serif_4 } from "next/font/google";

// Matches the app's reader fonts (nascente-app/src/theme/typography.ts):
// Literata for reading/headings, Source Serif 4 for the "N" logo mark.
export const literata = Literata({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-literata",
  display: "swap",
});

export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-serif",
  display: "swap",
});
