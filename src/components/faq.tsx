"use client";

import { useState } from "react";
import { PlusGlyph } from "./icons";
import type { Dictionary } from "@/i18n/types";

export function Faq({ dict }: { dict: Dictionary["faq"] }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="perguntas" className="mx-auto max-w-[760px] px-6 pb-5 pt-[104px] sm:px-8">
      <div className="text-center">
        <p className="text-[12px] font-bold uppercase tracking-[2.4px] text-primary">
          {dict.eyebrow}
        </p>
        <h2 className="mt-4 font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.5px] text-text-primary sm:text-[38px]">
          {dict.title}
        </h2>
      </div>

      <div className="mt-11 border-t border-border-warm">
        {dict.items.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="border-b border-border-warm">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-5 px-1.5 py-6 text-left"
              >
                <span className="text-[17px] font-semibold text-text-primary sm:text-[18px]">
                  {item.q}
                </span>
                <span
                  className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full bg-accent-tint text-primary transition-transform duration-300"
                  style={{ transform: isOpen ? "rotate(135deg)" : "rotate(0deg)" }}
                >
                  <PlusGlyph width={18} height={18} />
                </span>
              </button>
              <div
                className="grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="min-h-0">
                  <p className="max-w-[600px] px-1.5 pb-[26px] text-[16px] leading-[1.6] text-text-secondary">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-10 text-center text-[16px] text-text-secondary">
        {dict.contactPrefix}{" "}
        <a
          href={`mailto:${dict.contactEmail}`}
          className="font-semibold text-primary hover:text-primary-hover"
        >
          {dict.contactEmail}
        </a>
      </p>
    </section>
  );
}
