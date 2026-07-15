import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Dictionary } from "@/i18n/types";

export function Faq({ dict }: { dict: Dictionary["faq"] }) {
  return (
    <section id="perguntas" className="mx-auto max-w-[760px] px-6 pb-5 pt-[104px] sm:px-8">
      <div className="text-center">
        <p className="text-[12px] font-bold uppercase tracking-[2.4px] text-primary">{dict.eyebrow}</p>
        <h2 className="mt-4 font-serif text-[30px] font-semibold leading-[1.12] tracking-[-0.5px] text-text-primary sm:text-[38px]">
          {dict.title}
        </h2>
      </div>

      <Accordion className="mt-11 border-t border-border-warm" defaultValue={[dict.items[0]?.q]}>
        {dict.items.map((item) => (
          <AccordionItem key={item.q} value={item.q} className="border-b border-border-warm">
            <AccordionTrigger className="items-center gap-5 px-1.5 py-6 text-left text-[17px] font-semibold text-text-primary hover:no-underline sm:text-[18px] [&>svg]:hidden [&_svg[data-slot=accordion-trigger-icon]]:hidden">
              <span className="flex-1">{item.q}</span>
              <span
                aria-hidden
                className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full bg-accent-tint text-[22px] leading-none text-primary transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-[135deg]"
              >
                +
              </span>
            </AccordionTrigger>
            <AccordionContent className="max-w-[600px] px-1.5 pb-[26px] text-[16px] leading-[1.6] text-text-secondary">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <p className="mt-10 text-center text-[16px] text-text-secondary">
        {dict.contactPrefix}{" "}
        <a href={`mailto:${dict.contactEmail}`} className="font-semibold text-primary hover:text-primary-hover">
          {dict.contactEmail}
        </a>
      </p>
    </section>
  );
}
