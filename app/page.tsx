'use client'
import Image from "next/image";
import styles from "./page.module.css";
import { Comfortaa, Zen_Loop } from "next/font/google";
import { ArrowLeftOutlined, ArrowRightOutlined, MailFilled, BulbFilled, CheckCircleOutlined, CloseOutlined, ExportOutlined, LockFilled, SettingOutlined } from "@ant-design/icons";
import { aboutMe, challenges, project, projects, stack, tech } from "@/utils";
import ScrollReveal from "@/hook";
import Contact from "@/UI/contact";
import { useCallback, useEffect, useState } from "react";


const font = Comfortaa({
  subsets: ["latin"],
})
const font_1 = Zen_Loop({ subsets: ["latin-ext"], weight: "400" })

const ordered = [...projects.filter(p => p.featured), ...projects.filter(p => !p.featured)];

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#challenges', label: 'Challenges' },
  { href: '#tools', label: 'Tools' },
  { href: '#contact', label: 'Contact' },
]

const cardStyle = { border: "1px solid #cacaca", padding: 20, borderRadius: 30, backgroundColor: "rgba(0, 0, 0, 0.5)" } as const
const sectionStyle = { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, gap: 35, zIndex: 1, backgroundColor: "rgba(0, 0, 0, 0.8)", padding: "80px 16px" } as const
const titleStyle = { fontSize: 'clamp(30px,12vw,90px)', textAlign: "center", color: "white", lineHeight: 1.1 } as const

function StackChips({ items }: { items: tech[] }) {
  return (
    <div className={styles.chips}>
      {items.map(({ name, photo }) =>
        <span className={styles.chip} key={name}>
          {photo && <Image width={16} height={16} src={photo} alt="" />}
          {name}
        </span>
      )}
    </div>
  )
}

function StatusBadge({ link }: { link?: string }) {
  return link
    ? <span className={`${styles.badge} ${styles.badgeLive}`}><span className={styles.liveDot} /> Live</span>
    : <span className={`${styles.badge} ${styles.badgePrivate}`}><LockFilled /> Private</span>
}

function ProjectLogo({ photo, name, size }: { photo?: string, name?: string, size: number }) {
  if (photo) return <Image style={{ objectFit: "contain" }} width={size} height={size} src={photo} alt={`${name ?? 'Company'} logo`} />
  return <div className={styles.monogram} style={{ width: size, height: size, fontSize: size / 4.6 }}>{(name ?? '?').slice(0, 6)}</div>
}

function ProjectCard({ project: p, onOpen }: { project: project, onOpen: () => void }) {
  const title = p.title.split(' | ')[0];
  return (
    <div className={`${styles.projectCard} ${p.featured ? styles.featured : ''}`}
      role="button" tabIndex={0} aria-label={`${title}: view details`} onClick={onOpen}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen() } }}>
      <div className={styles.cardHeader}>
        <div className={styles.cardLogo}><ProjectLogo photo={p.companyPhoto} name={p.companyName} size={p.featured ? 48 : 40} /></div>
        <span className={styles.cardCompany}>{p.companyName}</span>
        <StatusBadge link={p.projectLink} />
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDescription}>{p.description}</p>
        {p.featured && p.highlights && <ul className={styles.cardHighlights}>
          {p.highlights.map(h => <li key={h}><CheckCircleOutlined /> {h}</li>)}
        </ul>}
      </div>

      <StackChips items={p.stack} />

      <div className={styles.cardFooter}>
        <span className={styles.cardMore}>View details <ArrowRightOutlined /></span>
        {p.projectLink && <a className={styles.cardVisit} href={p.projectLink} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>Visit site <ExportOutlined /></a>}
      </div>
    </div>
  )
}

function ProjectModal({ project, onClose, onPrev, onNext, position }: { project: project, onClose: () => void, onPrev: () => void, onNext: () => void, position: string }) {
  const details = challenges.find(c => c.id && c.id === project.id);
  const title = project.title.split(' | ')[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = '' };
  }, []);

  const steps = details ? [
    { key: 'challenge', label: 'Challenge', icon: <SettingOutlined />, text: details.challenge },
    { key: 'solution', label: 'Solution', icon: <BulbFilled />, text: details.solution },
    { key: 'result', label: 'Result', icon: <CheckCircleOutlined />, text: details.result },
  ] : [];

  return (
    <div className={styles.modalBackdrop} onClick={onClose}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label={title} onClick={e => e.stopPropagation()}>
        <div className={styles.modalScroll} key={project.title}>
          <div className={styles.modalHero}>
            <button className={styles.modalClose} onClick={onClose} aria-label="Close"><CloseOutlined /></button>
            <div className={styles.cardHeader}>
              <div className={styles.cardLogo}><ProjectLogo photo={project.companyPhoto} name={project.companyName} size={56} /></div>
              <span className={styles.cardCompany}>{project.companyName}</span>
            </div>
            <h2 className={styles.modalTitle}>{title}</h2>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <StatusBadge link={project.projectLink} />
              {project.featured && <span className={`${styles.badge} ${styles.badgeFeatured}`}>★ Featured</span>}
            </div>
            <p className={styles.modalLead}>{project.description}</p>
          </div>

          {project.highlights && <div className={styles.modalSection}>
            <p className={styles.sectionLabel}>Key features</p>
            <div className={styles.featureGrid}>
              {project.highlights.map(h => <div key={h} className={styles.featureItem}><CheckCircleOutlined /> <span>{h}</span></div>)}
            </div>
          </div>}

          {steps.length > 0 && <div className={styles.modalSection}>
            <p className={styles.sectionLabel}>The story</p>
            <ol className={styles.timeline}>
              {steps.map(step =>
                <li key={step.key} className={`${styles.timelineItem} ${styles[step.key]}`}>
                  <span className={styles.timelineIcon}>{step.icon}</span>
                  <div>
                    <p className={styles.timelineLabel}>{step.label}</p>
                    <p className={styles.timelineText}>{step.text}</p>
                  </div>
                </li>)}
            </ol>
          </div>}

          <div className={styles.modalSection}>
            <p className={styles.sectionLabel}>Built with</p>
            <StackChips items={project.stack} />
          </div>

          {!project.projectLink && <div className={styles.privateNote}>
            <LockFilled /> <span>This is an internal system for the organization&apos;s staff, so it isn&apos;t open to the public. I&apos;m happy to walk you through it in a call.</span>
          </div>}
        </div>

        <div className={styles.modalFooter}>
          <div className={styles.modalNav}>
            <button onClick={onPrev} aria-label="Previous project"><ArrowLeftOutlined /></button>
            <span>{position}</span>
            <button onClick={onNext} aria-label="Next project"><ArrowRightOutlined /></button>
          </div>
          {project.projectLink
            ? <a className={styles.cardVisit} href={project.projectLink} target="_blank" rel="noopener noreferrer">Visit site <ExportOutlined /></a>
            : <a className={styles.cardVisit} href="https://mail.google.com/mail/?view=cm&fs=1&to=01davp@gmail.com&su=Project%20demo" target="_blank" rel="noopener noreferrer"><MailFilled /> Request a demo</a>}
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [selected, setSelected] = useState<project | null>(null);
  const selectedIndex = selected ? ordered.indexOf(selected) : -1;
  const closeModal = useCallback(() => setSelected(null), []);
  const prevProject = useCallback(() => setSelected(cur => cur ? ordered[(ordered.indexOf(cur) - 1 + ordered.length) % ordered.length] : cur), []);
  const nextProject = useCallback(() => setSelected(cur => cur ? ordered[(ordered.indexOf(cur) + 1) % ordered.length] : cur), []);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div style={{ backgroundColor: "#1a1a1a", ...font.style, }}>
      <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
        <a href="#home" className={styles.navBrand}>Diomedes Vallejo</a>
        <div className={styles.navLinks}>
          {navLinks.map(l => <a key={l.href} href={l.href} className={l.href === '#projects' ? styles.navHighlight : ''}>{l.label}</a>)}
        </div>
      </nav>

      <div id="home" style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", justifyContent: "flex-start", height: "100dvh", flexWrap: "wrap", color: "#cacaca", flex: 1 }} className={styles.container}>
        <Image priority style={{ height: '100dvh', width: "100%", minWidth: "450px", maxWidth: "600px", objectFit: "cover" }} width={700} height={900} src={'/heroImage.jpeg'} alt="Diomedes Vallejo" />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", flex: 1, gap: 30, top: 0, zIndex: 2, backgroundColor: "rgba(0, 0, 0, 0.8)", padding: "70px 10px 10px" }}>
          <Image width={60} height={60} src={'/bulb.gif'} alt="Light bulb" unoptimized />
          <h1 style={titleStyle} className={font_1.className}>DO YOU HAVE AN IDEA?</h1>
          <h2 style={{ fontSize: 20, width: "70%", minWidth: 300, textAlign: "center", fontWeight: "normal", lineHeight: 1.5 }}>Let&apos;s make it happen! My name is <strong style={{ fontWeight: "bold", color: "white" }}>Diomedes Vallejo</strong>, and I have been turning people&apos;s dreams and ideas into software since <strong style={{ fontWeight: "bold", color: "white" }}>2020</strong>.</h2>
          <h3 style={{ fontSize: 20, width: "70%", minWidth: 300, textAlign: "center", fontWeight: "normal", lineHeight: 1.5 }}>Whether you are <strong style={{ fontWeight: "bold", color: "white" }}>starting</strong> your project or want to <strong style={{ fontWeight: "bold", color: "white" }}>level it up</strong>, I&apos;m here to take it where it needs to go.</h3>
          <a href="#projects" className={`${styles.button} ${styles.buttonPrimary}`} style={{ width: "auto", padding: "0 28px", height: 46 }}>See my projects <ArrowRightOutlined /></a>
          <Contact />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", width: "100%", backgroundColor: "black", color: "#cacaca", gap: 60 }}>
        <section id="about" className={styles.section} style={{ ...sectionStyle, marginTop: 60 }} >
          <Image width={60} height={60} src={'/bulb.gif'} alt="Light bulb" unoptimized />
          <h1 style={titleStyle} className={font_1.className}>Something you should know <span style={{ fontWeight: "bold" }}>about me</span></h1>
          <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "stretch", justifyContent: "center", gap: 40 }}>
            {aboutMe.map(({ icon, description }, index) =>
              <ScrollReveal key={index}>
                <div className={styles.cardContainer} style={{ ...cardStyle, minHeight: 400, width: 300, textAlign: "center" }}>
                  {icon}
                  <p style={{ fontSize: 20, color: "white", fontWeight: "normal", marginTop: 40, lineHeight: 1.5 }}>{description}</p>
                </div>
              </ScrollReveal>)}
          </div>
        </section>

        <section id="projects" className={styles.section} style={sectionStyle} >
          <Image width={60} height={60} src={'/bulb.gif'} alt="Light bulb" unoptimized />
          <h1 style={titleStyle} className={font_1.className}><span style={{ fontWeight: "bold" }}>Once</span> ideas, <span style={{ fontWeight: "bold" }}>now</span> real projects</h1>
          <p style={{ fontSize: 18, textAlign: "center", maxWidth: 640, lineHeight: 1.6 }}>
            {projects.length} systems in production for companies and a university. Click any project to see the challenge, the solution and the results.
          </p>
          {[{ label: 'Featured work', items: projects.filter(p => p.featured), featured: true },
            { label: 'More projects', items: projects.filter(p => !p.featured), featured: false }].map(group =>
            <div key={group.label} className={styles.projectGroup}>
              <p className={styles.groupLabel}>{group.label}</p>
              <div className={`${styles.projectGrid} ${group.featured ? styles.projectGridFeatured : ''}`}>
                {group.items.map(p =>
                  <ScrollReveal key={p.title}>
                    <ProjectCard project={p} onOpen={() => setSelected(p)} />
                  </ScrollReveal>)}
              </div>
            </div>)}
        </section>

        <section id="challenges" className={styles.section} style={sectionStyle} >
          <Image width={60} height={60} src={'/bulb.gif'} alt="Light bulb" unoptimized />
          <h1 style={titleStyle} className={font_1.className}>No <span style={{ fontWeight: "bold" }}>challenge</span> is too big to be <span style={{ fontWeight: "bold" }}>handled</span></h1>
          <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "stretch", justifyContent: "center", gap: 40 }}>
            {challenges.map(({ companyPhoto, challenge, result, solution, companyName }, index) =>
              <ScrollReveal key={index}>
                <div className={styles.cardContainer} style={{ ...cardStyle, minHeight: 300, width: "100%", maxWidth: 720, minWidth: 300, gap: 10, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                  <ProjectLogo photo={companyPhoto} name={companyName.split(' |')[0]} size={40} />
                  <p style={{ fontSize: 16, fontWeight: "bolder", color: "white" }}>{companyName}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <p className={styles.challengeText}><span className={styles.label}><SettingOutlined style={{ color: "orange" }} /> Challenge: </span>{challenge}</p>
                    <p className={styles.challengeText}><span className={styles.label}><BulbFilled style={{ color: "yellow" }} /> Solution: </span>{solution}</p>
                    <p className={styles.challengeText}><span className={styles.label}><CheckCircleOutlined style={{ color: "#4ade80" }} /> Results: </span>{result}</p>
                  </div>
                </div>
              </ScrollReveal>)}
          </div>
        </section>

        <section id="tools" className={styles.section} style={sectionStyle} >
          <Image width={60} height={60} src={'/bulb.gif'} alt="Light bulb" unoptimized />
          <h1 style={titleStyle} className={font_1.className}><span style={{ fontWeight: "bold" }}>Right</span> tools, <span style={{ fontWeight: "bold" }}>faster</span> deployment</h1>
          <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "stretch", justifyContent: "center", gap: 40 }}>
            {stack.map(({ companyPhoto, description, title, stack }, index) =>
              <ScrollReveal key={index}>
                <div className={styles.cardContainer} style={{ ...cardStyle, minHeight: 420, width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
                  {companyPhoto && <Image width={150} height={150} src={companyPhoto} alt="" />}
                  <p style={{ fontSize: 20, color: "white", fontWeight: "bold" }}>{title}</p>
                  <p style={{ fontSize: 17, color: "#cacaca", lineHeight: 1.5, flex: 1 }}>{description}</p>
                  <StackChips items={stack} />
                </div>
              </ScrollReveal>)}
          </div>
        </section>

        <ScrollReveal key={'contact'}>
          <section id="contact" className={styles.section} style={{ ...sectionStyle, marginBottom: 20 }} >
            <Image width={60} height={60} src={'/bulb.gif'} alt="Light bulb" unoptimized />
            <h1 style={titleStyle} className={font_1.className}>Still thinking about it? <span style={{ fontWeight: "bold" }}>Let&apos;s talk</span></h1>
            <Image style={{ objectFit: "cover", borderRadius: "100%" }} width={260} height={260} src={'/heroImage.jpeg'} alt="Diomedes Vallejo" />
            <Contact />
          </section>
        </ScrollReveal>
      </div>

      {selected && <ProjectModal project={selected} onClose={closeModal} onPrev={prevProject} onNext={nextProject} position={`${selectedIndex + 1} / ${ordered.length}`} />}
    </div>
  );
}
