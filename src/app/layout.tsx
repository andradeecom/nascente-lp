import type { ReactNode } from "react";
import "@fontsource-variable/literata";
import "@fontsource-variable/literata/wght-italic.css";
import "@fontsource-variable/source-serif-4";
import "./globals.css";

// The <html> element is rendered in
// [locale]/layout.tsx so it can depend on the resolved locale.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
