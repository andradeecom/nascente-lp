import type { ReactNode } from "react";
import "./globals.css";
import { Geist } from "next/font/google";

// TODO: Remove this font...
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

// The <html> element (with lang + font variables) is rendered in
// [locale]/layout.tsx so it can depend on the resolved locale.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
