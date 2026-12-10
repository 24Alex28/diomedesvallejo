import "@fontsource-variable/fraunces";
import "@fontsource-variable/manrope";
import Image from "next/image";
import { stack } from "@/utils";
import { email, mailto, ordered, principles, shortTitle, socials, storyFor } from "../data";
import s from "./a.module.css";

export default function OptionA() {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <a href="#top" className={s.mark}>Diomedes Vallejo</a>
        <nav className={s.links}>
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#tools">Tools</a>
          <a href={mailto} className={s.topCta}>Email me</a>
        </nav>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.bulb} aria-hidden="true">
          <span className={s.glass} />
          <span className={s.filament} />
          <span className={s.base} />
        </div>
        <h1 className={s.headline}>Do you have an idea?</h1>
        <p className={s.subhead}>Let&apos;s switch it on.</p>
        <p className={s.intro}>
          I&apos;m Diomedes Vallejo, a full stack developer from the Dominican Republic. Since 2020 I&apos;ve turned ideas into
          systems that telecoms, universities and brands use every day.
        </p>
        <div className={s.heroActions}>
          <a href="#work" className={s.primary}>See the work</a>
          <a href={mailto} className={s.secondary}>Start a project</a>
        </div>
      </section>

      <section id="work" className={s.work}>
        <h2 className={s.sectionTitle}>Ideas that are now running</h2>
        <p className={s.sectionLead}>Seven systems in production. Open any of them to read how it was built.</p>

        <div className={s.rows}>
          {ordered.map(p => {
            const story = storyFor(p);
            return (
              <details key={p.title} className={`${s.row} ${p.featured ? s.rowFeatured : ""}`}>
                <summary className={s.summary}>
                  <span className={s.logo}>
                    {p.companyPhoto
                      ? <Image src={p.companyPhoto} alt="" width={44} height={44} unoptimized={p.companyPhoto.endsWith(".gif")} />
                      : <span>{p.companyName?.slice(0, 2)}</span>}
                  </span>
                  <span className={s.rowMain}>
                    <span className={s.client}>{p.companyName}</span>
                    <span className={s.rowTitle}>{shortTitle(p)}</span>
                    <span className={s.rowDesc}>{p.description}</span>
                  </span>
                  <span className={p.projectLink ? s.live : s.private}>{p.projectLink ? "Live" : "Private"}</span>
                </summary>

                <div className={s.detail}>
                  {p.highlights && <ul className={s.highlights}>{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>}
                  {story && <dl className={s.story}>
                    <div><dt>The problem</dt><dd>{story.challenge}</dd></div>
                    <div><dt>What I built</dt><dd>{story.solution}</dd></div>
                    <div><dt>What changed</dt><dd>{story.result}</dd></div>
                  </dl>}
                  <p className={s.stackLine}>Built with {p.stack.map(t => t.name).join(", ")}</p>
                  {p.projectLink
                    ? <a className={s.primary} href={p.projectLink} target="_blank" rel="noopener noreferrer">Visit the site</a>
                    : <p className={s.note}>This is an internal system, so it isn&apos;t public. <a href={mailto}>Ask me for a walkthrough.</a></p>}
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <section id="approach" className={s.approach}>
        <h2 className={s.sectionTitle}>How I work</h2>
        <div className={s.principles}>
          {principles.map(pr => (
            <div key={pr.title}>
              <h3>{pr.title}</h3>
              <p>{pr.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="tools" className={s.tools}>
        <h2 className={s.sectionTitle}>The tools behind it</h2>
        <div className={s.toolGrid}>
          {stack.map(group => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <p className={s.toolList}>{group.stack.map(t => t.name).join(" / ")}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className={s.contact}>
        <p className={s.contactLine}>Still thinking about it?</p>
        <a href={mailto} className={s.contactEmail}>{email}</a>
        <div className={s.socials}>
          {socials.map(x => <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a>)}
        </div>
      </footer>
    </div>
  );
}
