import { StoreButton } from "./StoreButton";
import { Phone, type Screen } from "./Phone";
import { Wordmark } from "./brand/Brand";
import { SiteFooter } from "./Sections";
import { qrSvg } from "../lib/qr";
import { storeUrl } from "../lib/attribution";
import { LOGIN } from "../lib/links";
import s from "./Landing.module.css";

export type LandingRow = { title: string; line: string; screen: Screen };
export type LandingFaq = { q: string; a: string };

/** A topic page in the homepage's materials: nav, the claim, rows of real screens, answers, the download. */
export async function Landing({ eyebrow, title, sub, rows, faq, closing, campaign }: {
  eyebrow: string; title: string; sub: string; rows: readonly LandingRow[]; faq: readonly LandingFaq[]; closing: string; campaign: string;
}) {
  const qr = await qrSvg(storeUrl(campaign));
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <nav className={s.nav} aria-label="Main">
        <a href="/" aria-label="Awekn home"><Wordmark className={s.navWord} /></a>
        <div className={s.navLinks}>
          <a href={LOGIN}>Log in</a>
          <a href="#get" className={s.navCta}>Get the app</a>
        </div>
      </nav>
      <main>
        <header className={s.hero}>
          <p className={s.eyebrow}>{eyebrow}</p>
          <h1 className={`${s.h1} chrome-type`}>{title}</h1>
          <p className={s.sub}>{sub}</p>
          <div className={s.heroCta}><StoreButton size="lg" qr={qr} /></div>
        </header>
        <div className={s.rows}>
          {rows.map((r, i) => (
            <section key={r.title} className={s.row} aria-labelledby={`row-${i}`}>
              <div className={s.rowWords}>
                <h2 className={s.rowTitle} id={`row-${i}`}>{r.title}</h2>
                <p className={s.rowLine}>{r.line}</p>
              </div>
              <Phone screen={r.screen} sizes="(min-width: 900px) 280px, 62vw" className={s.rowPhone} priority={i === 0} />
            </section>
          ))}
        </div>
        <section className={s.faq} aria-labelledby="faq-title">
          <h2 className={s.faqTitle} id="faq-title">Questions</h2>
          {faq.map((f) => (
            <details key={f.q} className={s.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
        <section className={s.close} id="get" aria-labelledby="get-title">
          <h2 className={`${s.closeTitle} chrome-type`} id="get-title">{closing}</h2>
          <StoreButton size="lg" showAndroid qr={qr} />
          <nav className={s.more} aria-label="More">
            <a href="/">Everything Awekn does</a>
            <a href="/hevy-alternative">Coming from Hevy</a>
            <a href="/powerlifting">For powerlifting</a>
            <a href="/bodybuilding">For bodybuilding</a>
          </nav>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}

/** the per-page metadata every topic page shares (own canonical, og:url, "X · Awekn") */
export function landingMetadata(path: string, title: string, description: string) {
  const url = `https://awekn.com${path}`;
  return {
    title: `${title} · Awekn`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} · Awekn`, description, url, type: "website" as const, siteName: "Awekn" },
    twitter: { card: "summary_large_image" as const, title: `${title} · Awekn`, description },
  };
}
