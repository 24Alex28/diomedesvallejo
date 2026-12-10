'use client'
import { useEffect, useState } from "react";
import s from "./motion.module.css";

/** Marks every [data-reveal] element with data-shown once it scrolls into view. */
export function RevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(el => el.dataset.shown = "true");
      return;
    }
    document.documentElement.dataset.motion = "on";
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).dataset.shown = "true";
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

type Item = { id: string, label: string, accent: string };

/** Sticky list of projects that highlights the one in view. */
export function ProjectIndex({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const work = document.getElementById("work");
    const bands = items.map(i => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      if (!work) return;
      const r = work.getBoundingClientRect();
      setVisible(r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5);
      const mid = window.innerHeight * 0.4;
      const current = bands.find(b => { const br = b.getBoundingClientRect(); return br.top <= mid && br.bottom > mid; });
      setActive(current?.id ?? null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [items]);

  return (
    <nav className={`${s.index} ${visible ? s.indexVisible : ""}`} aria-label="Projects">
      <ol>
        {items.map(i => (
          <li key={i.id}>
            <a href={`#${i.id}`} className={active === i.id ? s.active : ""} style={{ "--accent": i.accent } as React.CSSProperties}
              aria-current={active === i.id ? "true" : undefined}>
              <span className={s.dot} />
              <span className={s.label}>{i.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
