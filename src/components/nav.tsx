import Link from "next/link";
import { Wordmark } from "./logo";
import { LocaleSwitcher } from "./locale-switcher";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function Nav({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const links = [
    { href: "#recursos", label: dict.nav.features },
    { href: "#temas", label: dict.nav.themes },
    { href: "#perguntas", label: dict.nav.faq }
  ];

  return (
    <header className="sticky top-0 z-[100] border-b border-black/[0.06] bg-white/[0.82] backdrop-blur-[18px] backdrop-saturate-[1.8]">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-6 sm:px-8">
        <Link href={`/${locale}`} aria-label="Nascente">
          <Wordmark />
        </Link>

        <div className="flex items-center gap-6 sm:gap-[34px]">
          <nav className="hidden items-center gap-[30px] md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-[#4A4A46] transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <LocaleSwitcher current={locale} />

          <Button
            render={<a href="#baixar" />}
            nativeButton={false}
            className="hidden sm:flex h-[42px] rounded-[11px] bg-primary px-[22px] text-[15px] font-semibold shadow-[0_6px_16px_-6px_rgba(74,108,79,0.6)] hover:bg-primary-hover"
          >
            <span className="text-primary-foreground">{dict.nav.download}</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
