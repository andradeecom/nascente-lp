import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";

const labels: Record<Locale, string> = { pt: "PT", es: "ES", en: "EN" };

export function LocaleSwitcher({ current }: { current: Locale }) {
  return (
    <div className="flex items-center gap-1 rounded-[10px] border border-border-warm bg-muted p-1 text-[13px] font-semibold">
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={`/${locale}`}
            aria-current={active ? "true" : undefined}
            className={`rounded-[7px] px-2.5 py-1 transition-colors ${
              active
                ? "bg-white text-primary shadow-[0_1px_3px_rgba(20,20,20,0.08)]"
                : "text-text-tertiary hover:text-text-secondary"
            }`}
          >
            {labels[locale]}
          </Link>
        );
      })}
    </div>
  );
}
