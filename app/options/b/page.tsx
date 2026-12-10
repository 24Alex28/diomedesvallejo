import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import Image from "next/image";
import { stack } from "@/utils";
import { email, mailto, ordered, principles, shortTitle, socials, storyFor } from "../data";
import s from "./b.module.css";

const facts = [
  { value: "7M+", label: "transactions a month run through the system I built for Claro" },
  { value: "2020", label: "the year I started shipping software for clients" },
  { value: String(ordered.length), label: "systems in production for companies and a university" },
];

export default function OptionB() {
  return (
    <div className={s.page}>
      <header className={s.top}>
        <a href="#top" className={s.mark}>DV</a>
        <nav className={s.links}>
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#tools">Tools</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className={s.available}>Available for new projects</span>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.heroText}>
          <h1 className={s.name}>Diomedes<br />Vallejo</h1>
          <p className={s.role}>Full stack developer. I build the web systems companies run on every day, from the first idea to production.</p>
          <div className={s.actions}>
            <a href="#work" className={s.primary}>Browse case studies</a>
            <a href={mailto} className={s.secondary}>Email me</a>
          </div>
        </div>
        <div className={s.heroSide}>
          <Image src="/heroImage.jpeg" alt="Diomedes Vallejo" width={420} height={520} className={s.portrait} priority />
          <dl className={s.facts}>
            {facts.map(f => (
              <div key={f.value}>
                <dt>{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="work" className={s.section}>
        <div className={s.sectionHead}>
          <h2>Case studies</h2>
          <p>Each one started as someone&apos;s idea. Select a project to see the problem, the build and the result.</p>
        </div>

        <div className={s.index} role="list">
          <div className={s.indexHead} aria-hidden="true">
            <span>Project</span><span>Client</span><span>Built with</span><span>Access</span>
          </div>
          {ordered.map(p => {
            const story = storyFor(p);
            return (
              <details key={p.title} className={s.item} role="listitem">
                <summary className={s.itemRow}>
                  <span className={s.itemTitle}>{shortTitle(p)}</span>
                  <span className={s.itemClient}>
                    {p.companyPhoto && <Image src={p.companyPhoto} alt="" width={22} height={22} unoptimized={p.companyPhoto.endsWith(".gif")} />}
                    {p.companyName}
                  </span>
                  <span className={s.itemStack}>{p.stack.slice(0, 3).map(t => t.name).join(", ")}{p.stack.length > 3 ? ` +${p.stack.length - 3}` : ""}</span>
                  <span className={p.projectLink ? s.live : s.private}>{p.projectLink ? "Live site" : "Private"}</span>
                </summary>
                <div className={s.itemBody}>
                  <p className={s.lead}>{p.description}</p>
                  {p.highlights && <ul className={s.highlights}>{p.highlights.map(h => <li key={h}>{h}</li>)}</ul>}
                  {story && <div className={s.story}>
                    <div><h3>Problem</h3><p>{story.challenge}</p></div>
                    <div><h3>Build</h3><p>{story.solution}</p></div>
                    <div><h3>Result</h3><p>{story.result}</p></div>
                  </div>}
                  <div className={s.itemFoot}>
                    <span>{p.stack.map(t => t.name).join(", ")}</span>
                    {p.projectLink
                      ? <a href={p.projectLink} target="_blank" rel="noopener noreferrer" className={s.primary}>Open live site</a>
                      : <a href={mailto} className={s.secondary}>Request a walkthrough</a>}
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <section id="approach" className={s.section}>
        <div className={s.sectionHead}><h2>How I work</h2></div>
        <div className={s.cols}>
          {principles.map(pr => <div key={pr.title}><h3>{pr.title}</h3><p>{pr.text}</p></div>)}
        </div>
      </section>

      <section id="tools" className={s.section}>
        <div className={s.sectionHead}><h2>Tools</h2></div>
        <div className={s.cols}>
          {stack.map(g => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <ul className={s.toolList}>{g.stack.map(t => <li key={t.name}>{t.name}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className={s.contact}>
        <h2>Have an idea? Let&apos;s talk about it.</h2>
        <a href={mailto} className={s.bigMail}>{email}</a>
        <div className={s.socials}>
          {socials.map(x => <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer">{x.label}</a>)}
        </div>
      </footer>
    </div>
  );
}
