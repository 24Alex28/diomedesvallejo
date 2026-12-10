import "@fontsource-variable/unbounded";
import "@fontsource-variable/dm-sans";
import Image from "next/image";
import type { CSSProperties } from "react";
import { stack } from "@/utils";
import { email, mailto, ordered, principles, shortTitle, socials, storyFor } from "./siteData";
import s from "./page.module.css";

// Each band is a soft tint of its client's colour; the full brand colour is kept for small accents.
const bands: Record<string, { bg: string, fg: string, accent: string }> = {
  "milett": { bg: "#eef7f2", fg: "#14402f", accent: "#2f8f66" },
  "claro-bounces": { bg: "#fdf2f0", fg: "#6e1810", accent: "#da291c" },
  "claro-promotions": { bg: "#fbf6f5", fg: "#6e1810", accent: "#da291c" },
  "fem-transportation": { bg: "#eef3fb", fg: "#163668", accent: "#2c66c4" },
  "fem-calendar": { bg: "#f6f9fd", fg: "#163668", accent: "#2c66c4" },
  "maintenance": { bg: "#eef3fb", fg: "#163668", accent: "#2c66c4" },
  "recurring-files": { bg: "#f6f9fd", fg: "#163668", accent: "#2c66c4" },
};

export default function Home() {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <a href="#top" className={s.mark}>Diomedes Vallejo</a>
        <a href={mailto} className={s.topCta}>Let&apos;s talk</a>
      </header>

      <section id="top" className={s.hero}>
        <h1 className={s.headline}>Ideas into software that people use.</h1>
        <div className={s.heroFoot}>
          <p>
            I&apos;m Diomedes, a full stack developer. Since 2020 I&apos;ve built systems for Claro, ISFODOSU and Milett,
            from e-commerce to platforms that move 7 million transactions a month.
          </p>
          <div className={s.swatches} aria-label="Clients">
            {ordered.map(p => {
              const b = bands[p.id ?? ""];
              return <a key={p.title} href={`#${p.id}`} title={shortTitle(p)} style={{ background: b?.accent }} />;
            })}
          </div>
        </div>
      </section>

      <main id="work">
        {ordered.map(p => {
          const b = bands[p.id ?? ""] ?? bands["recurring-files"];
          const story = storyFor(p);
          const style = { "--bg": b.bg, "--fg": b.fg, "--accent": b.accent } as CSSProperties;
          return (
            <section key={p.title} id={p.id} className={`${s.band} ${p.featured ? s.bandFeatured : ""}`} style={style}>
              <div className={s.bandHead}>
                <div className={s.client}>
                  {p.companyPhoto && <span className={s.logo}><Image src={p.companyPhoto} alt="" width={40} height={40} unoptimized={p.companyPhoto.endsWith(".gif")} /></span>}
                  <span>{p.companyName}</span>
                  <span className={s.access}>{p.projectLink ? "Live" : "Private"}</span>
                </div>
                <h2 className={s.bandTitle}>{shortTitle(p)}</h2>
              </div>

              <div className={s.bandBody}>
                <p className={s.lead}>{p.description}</p>
                {p.highlights && <ul className={s.highlights}>{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>}
                {story && <details className={s.story}>
                  <summary>How it was built</summary>
                  <dl>
                    <dt>Challenge</dt><dd>{story.challenge}</dd>
                    <dt>Solution</dt><dd>{story.solution}</dd>
                    <dt>Result</dt><dd>{story.result}</dd>
                  </dl>
                </details>}
                <p className={s.stackLine}>{p.stack.map(t => t.name).join("  /  ")}</p>
                {p.projectLink
                  ? <a href={p.projectLink} target="_blank" rel="noopener noreferrer" className={s.bandCta}>Visit the site</a>
                  : <a href={mailto} className={s.bandGhost}>Ask for a private demo</a>}
              </div>
            </section>
          );
        })}
      </main>

      <section className={s.plain}>
        <h2 className={s.plainTitle}>How I work</h2>
        <div className={s.grid}>
          {principles.map(pr => <div key={pr.title}><h3>{pr.title}</h3><p>{pr.text}</p></div>)}
        </div>
      </section>

      <section className={s.plain}>
        <h2 className={s.plainTitle}>Tools</h2>
        <div className={s.grid}>
          {stack.map(g => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <div className={s.chips}>{g.stack.map(t => <span key={t.name}>{t.name}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className={s.contact}>
        <h2>Your idea could be the next band on this page.</h2>
        <a href={mailto} className={s.contactCta}>{email}</a>
        <div className={s.socials}>
          {socials.map(x => <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a>)}
        </div>
      </footer>
    </div>
  );
}
