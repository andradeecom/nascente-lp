import { BookOpen, CloudSlash, Sparkle, DownloadSimple } from "./phosphor";
import { ScreenshotCarousel } from "./screenshot-carousel";
import { Logo } from "./logo";
import type { LandingCopy } from "@/i18n/types";

const appStore = "https://apps.apple.com/lc/app/nascente-daily-bible-reader/id6792562241";
export function Landing({ copy: t }: { copy: LandingCopy }) {
  const icons = [CloudSlash, BookOpen, Sparkle];
  return (
    <main id="main-content" className="lp-main">
      <section className="lp-hero" id="baixar">
        <div className="lp-hero-copy">
          <div>
            <p className="lp-eyebrow">
              <span>PT · ES · EN</span> {t.eyebrow}
            </p>
            <h1>{t.title}</h1>
            <p className="lp-intro">{t.intro}</p>
            <div className="lp-actions">
              <a className="lp-button" href={appStore}>
                <DownloadSimple size={18} />
                {t.download}
              </a>
              <span>{t.android}</span>
            </div>
          </div>
        </div>
        <ScreenshotCarousel copy={t.carousel} />
      </section>
      <section id="recursos" className="lp-features" aria-label={t.featuresLabel}>
        {t.features.map(([title, body], index) => {
          const Icon = icons[index];
          return (
            <article key={title}>
              <div className="lp-feature-meta">
                <Icon size={24} aria-hidden="true" />
                <span>0{index + 1}</span>
              </div>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          );
        })}
      </section>
      <section id="temas" className="lp-themes" aria-label={t.themesLabel}>
        <div>
          <p>{t.light}</p>
          <blockquote>“{t.verse}”</blockquote>
          <span>{t.lightCaption}</span>
        </div>
        <div>
          <p>{t.dark}</p>
          <blockquote>“{t.verse}”</blockquote>
          <span>{t.darkCaption}</span>
        </div>
      </section>
      <section id="perguntas" className="lp-faq">
        <div className="lp-faq-intro">
          <div>
            <p>{t.faqLabel}</p>
            <h2>{t.faqTitle}</h2>
          </div>
          <span>
            {t.contact} <a href="mailto:info@nascente.app">{t.contactLink}</a>
          </span>
        </div>
        <div>
          {t.faq.map(([q, a]) => (
            <article key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="lp-close">
        <div className="lp-close-title">
          <div className="lp-close-icon">
            <Logo size={64} dark />
          </div>
          <div>
            <h2>{t.close}</h2>
            <p>{t.closeSub}</p>
          </div>
        </div>
        <a className="lp-button lp-button-light" href={appStore}>
          <DownloadSimple size={18} />
          {t.download}
        </a>
      </section>
    </main>
  );
}
