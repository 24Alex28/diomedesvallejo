import Image from "next/image";
import { techStack, tech } from "@/utils";
import s from "./tools.module.css";

function Logo({ t, size = "md" }: { t: tech, size?: "md" | "lg" }) {
  const dark = t.name === "Vercel";
  return (
    <div className={`${s.logoTile} ${size === "lg" ? s.logoTileLg : ""}`}>
      <span className={`${s.logoBox} ${dark ? s.logoDark : ""}`}>
        {t.photo && <Image src={t.photo} alt="" width={40} height={40} />}
      </span>
      <span className={s.logoName}>{t.name}</span>
    </div>
  );
}

const pipeline = [
  { step: "Code", detail: "Merge requests and reviews", tools: [techStack.Gitlab] },
  { step: "Build", detail: "Tests and builds on every push", tools: [techStack.Jenkins] },
  { step: "Store", detail: "Versioned build artifacts", tools: [techStack.Nexus] },
  { step: "Deploy", detail: "Containers, serverless or edge", tools: [techStack.Openshift, techStack.Vercel, techStack.Firebase] },
];

export default function Tools() {
  return (
    <div className={s.bento}>
      <article className={`${s.card} ${s.frontend}`}>
        <header className={s.head}>
          <h3>Frontend</h3>
          <p>Interfaces that feel smooth, load fast and work on any screen.</p>
        </header>
        <div className={s.logos}>
          {[techStack.Nextjs, techStack.React, techStack.JavaScript, techStack.Html, techStack.Css].map(t => <Logo key={t.name} t={t} size="lg" />)}
        </div>
        <p className={s.usedIn}>Used in Milett, FEM Transportation, the Activities Calendar and Prepaid Bounces</p>
      </article>

      <article className={`${s.card} ${s.backend}`}>
        <header className={s.head}>
          <h3>Backend</h3>
          <p>APIs and batch jobs that stay reliable under real traffic.</p>
        </header>
        <div className={s.logos}>
          {[techStack.Spring, techStack.Express, techStack.Nextjs].map(t => <Logo key={t.name} t={t} />)}
        </div>
        <p className={s.usedIn}>Behind 7M+ transactions a month at Claro</p>
      </article>

      <article className={`${s.card} ${s.data}`}>
        <header className={s.head}>
          <h3>Databases</h3>
          <p>Data models designed for speed and indexed for the questions people ask.</p>
        </header>
        <div className={s.logos}>
          {[techStack.Oracle, techStack.Postgres, techStack.Neon, techStack.Firebase].map(t => <Logo key={t.name} t={t} />)}
        </div>
        <p className={s.usedIn}>Oracle at Claro, PostgreSQL on Neon at ISFODOSU, Firebase for live tracking</p>
      </article>

      <article className={`${s.card} ${s.devops}`}>
        <header className={s.head}>
          <h3>Deployment and DevOps</h3>
          <p>Every change takes the same path from commit to production.</p>
        </header>
        <ol className={s.pipeline}>
          {pipeline.map(p => (
            <li key={p.step} className={s.stage}>
              <div className={s.stageLogos}>
                {p.tools.map(t => (
                  <span key={t.name} className={`${s.logoBox} ${t.name === "Vercel" ? s.logoDark : ""}`} title={t.name}>
                    {t.photo && <Image src={t.photo} alt={t.name} width={40} height={40} />}
                  </span>
                ))}
              </div>
              <span className={s.stageName}>{p.step}</span>
              <span className={s.stageTools}>{p.tools.map(t => t.name).join(", ")}</span>
              <span className={s.stageDetail}>{p.detail}</span>
            </li>
          ))}
        </ol>
        <p className={s.usedIn}>The full pipeline runs the Claro systems; ISFODOSU and Milett apps ship on Vercel and Firebase</p>
      </article>
    </div>
  );
}
