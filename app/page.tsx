import "@fontsource-variable/unbounded";
import "@fontsource-variable/dm-sans";
import Image from "next/image";
import type { CSSProperties } from "react";
import { stack } from "@/utils";
import { email, mailto, ordered, principles, shortTitle, socials, storyFor } from "./siteData";
import { Devices, ScreenKind, Tile } from "./components/Mockups";
import { ProjectIndex, RevealOnScroll } from "./components/Motion";
import s from "./page.module.css";

// Each band is a soft tint of its client's colour; the full brand colour is kept for accents.
const bands: Record<string, { bg: string, fg: string, accent: string, screen: ScreenKind }> = {
  "milett": { bg: "#eef7f2", fg: "#14402f", accent: "#2f8f66", screen: "shop" },
  "claro-bounces": { bg: "#fdf2f0", fg: "#6e1810", accent: "#da291c", screen: "dashboard" },
  "fem-transportation": { bg: "#eef3fb", fg: "#163668", accent: "#2c66c4", screen: "map" },
  "claro-promotions": { bg: "#fbf6f5", fg: "#6e1810", accent: "#da291c", screen: "segments" },
  "fem-calendar": { bg: "#f6f9fd", fg: "#163668", accent: "#2c66c4", screen: "calendar" },
  "maintenance": { bg: "#eef3fb", fg: "#163668", accent: "#2c66c4", screen: "inventory" },
  "recurring-files": { bg: "#f6f9fd", fg: "#163668", accent: "#2c66c4", screen: "files" },
};
const fallback = bands["recurring-files"];
const tone = (id?: string) => bands[id ?? ""] ?? fallback;
const vars = (id?: string) => { const b = tone(id); return { "--bg": b.bg, "--fg": b.fg, "--accent": b.accent } as CSSProperties; };

const facts = [
  { value: "7M+", label: "transactions a month through a system I built for Claro" },
  { value: "2020", label: "the year I started shipping software for clients" },
  { value: String(ordered.length), label: "systems in production today" },
];

export default function Home() {
  return (
    <div className={s.page}>
      <RevealOnScroll />
      <header className={s.top}>
        <a href="#top" className={s.mark}>Diomedes Vallejo</a>
        <nav className={s.topLinks}>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#tools">Tools</a>
        </nav>
        <a href={mailto} className={s.topCta}>Let&apos;s talk</a>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <p className={s.hello}>Hi, I&apos;m Diomedes, a full stack developer.</p>
          <h1 className={s.headline}>Ideas into software that people use.</h1>
          <p className={s.intro}>
            I build web and mobile systems for a telecom, a university and a natural-products brand,
            from the first conversation to production.
          </p>
          <div className={s.heroActions}>
            <a href="#work" className={s.primary}>See the projects</a>
            <a href={mailto} className={s.secondary}>Tell me your idea</a>
          </div>
          <dl className={s.facts}>
            {facts.map(f => <div key={f.value}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}
          </dl>
        </div>

        <div className={s.collage}>
          <div className={s.portrait}>
            <Image src="/heroImage.jpeg" alt="Diomedes Vallejo" fill sizes="(max-width: 900px) 70vw, 420px" priority />
          </div>
          <div className={`${s.float} ${s.floatA}`} style={vars("milett")}><Tile kind="shop" /></div>
          <div className={`${s.float} ${s.floatB}`} style={vars("claro-bounces")}><Tile kind="dashboard" /></div>
          <div className={`${s.float} ${s.floatC}`} style={vars("fem-transportation")}><Tile kind="map" /></div>
        </div>
      </section>

      <div className={s.workIntro}>
        <h2>Projects</h2>
        <p>Seven systems in production. Most are internal tools, so the screens below are drawn sketches of each app, not screenshots.</p>
      </div>

      <ProjectIndex items={ordered.map(p => ({ id: p.id ?? p.title, label: shortTitle(p), accent: tone(p.id).accent }))} />

      <main id="work">
        {ordered.map((p, i) => {
          const b = tone(p.id);
          const story = storyFor(p);
          return (
            <section key={p.title} id={p.id} className={`${s.band} ${p.featured ? s.bandFeatured : ""} ${i % 2 ? s.bandFlip : ""}`} style={vars(p.id)}>
              <div className={s.bandText}>
                <div className={s.client}>
                  {p.companyPhoto && <span className={s.logo}><Image src={p.companyPhoto} alt="" width={40} height={40} unoptimized={p.companyPhoto.endsWith(".gif")} /></span>}
                  <span>{p.companyName}</span>
                  <span className={s.access}>{p.projectLink ? "Live" : "Private"}</span>
                </div>
                <h2 className={s.bandTitle}>{shortTitle(p)}</h2>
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
                <div className={s.stack}>{p.stack.map(t => <span key={t.name}>{t.name}</span>)}</div>
                {p.projectLink
                  ? <a href={p.projectLink} target="_blank" rel="noopener noreferrer" className={s.bandCta}>Visit the site</a>
                  : <a href={mailto} className={s.bandGhost}>Ask for a private demo</a>}
              </div>

              <div className={s.bandVisual} data-reveal>
                <Devices kind={b.screen} />
              </div>
            </section>
          );
        })}
      </main>

      <section id="about" className={s.about}>
        <div className={s.aboutPhoto} data-reveal>
          <Image src="/heroImage.jpeg" alt="Diomedes Vallejo smiling" fill sizes="(max-width: 900px) 80vw, 380px" />
        </div>
        <div className={s.aboutText}>
          <h2 className={s.sectionTitle}>A bit about me</h2>
          <p>
            I&apos;m from the Dominican Republic and I&apos;ve been building software for clients since 2020. The work has taken me
            from telecom back-office systems at Claro, where one platform handles more than seven million transactions
            a month, to the tools ISFODOSU&apos;s staff use to move students, book spaces and keep equipment running, and to
            Milett&apos;s online store.
          </p>
          <p>
            I like owning the whole path: sitting with the people who will use the system, designing the data, building
            the frontend and the backend, and shipping it with a proper pipeline.
          </p>
          <div className={s.principles}>
            {principles.map(pr => <div key={pr.title}><h3>{pr.title}</h3><p>{pr.text}</p></div>)}
          </div>
        </div>
      </section>

      <section id="tools" className={s.plain}>
        <h2 className={s.sectionTitle}>Tools</h2>
        <div className={s.grid}>
          {stack.map(g => (
            <div key={g.title} className={s.toolCard}>
              <h3>{g.title}</h3>
              <p>{g.description}</p>
              <div className={s.chips}>{g.stack.map(t => <span key={t.name}>{t.name}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className={s.contact}>
        <div className={s.contactText}>
          <h2>Your idea could be the next project on this page.</h2>
          <a href={mailto} className={s.contactCta}>{email}</a>
          <div className={s.socials}>
            {socials.map(x => <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a>)}
          </div>
        </div>
        <div className={s.contactTiles} aria-hidden="true">
          <div style={vars("fem-calendar")}><Tile kind="calendar" /></div>
          <div style={vars("claro-promotions")}><Tile kind="segments" /></div>
        </div>
      </footer>
    </div>
  );
}
