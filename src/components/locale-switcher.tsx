"use client";

import { useRouter } from "next/navigation";
import { Globe } from "@/components/phosphor";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { locales, type Locale } from "@/i18n/config";

const labels: Record<Locale, string> = { pt: "PT", es: "ES", en: "EN" };

export function LocaleSwitcher({ current }: { current: Locale }) {
  const router = useRouter();

  return (
    <Select
      value={current}
      onValueChange={(value) => router.push(`/${value}`)}
      items={locales.map((locale) => ({ value: locale, label: labels[locale] }))}
    >
      <SelectTrigger
        size="sm"
        aria-label="Language"
        className="gap-1.5 border-border-warm bg-muted font-semibold text-text-secondary"
      >
        <Globe className="size-4 text-text-tertiary" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} className="min-w-24">
        {locales.map((locale) => (
          <SelectItem key={locale} value={locale} className="font-semibold">
            {labels[locale]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
