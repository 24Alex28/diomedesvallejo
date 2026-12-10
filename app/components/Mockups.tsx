import s from "./mockups.module.css";

export type ScreenKind = "shop" | "dashboard" | "segments" | "map" | "calendar" | "inventory" | "files";

const L = ({ w, strong }: { w: number, strong?: boolean }) =>
  <span className={strong ? s.lineStrong : s.line} style={{ width: `${w}%` }} />;

function Shell({ children, compact }: { children: React.ReactNode, compact?: boolean }) {
  return (
    <div className={s.app}>
      <div className={s.appBar}>
        <span className={s.brandDot} />
        {!compact && <><L w={10} /><L w={8} /><L w={9} /></>}
        <span className={s.spacer} />
        <span className={s.avatar} />
      </div>
      {children}
      {compact && <div className={s.feed}>
        {[70, 55, 80, 62, 74].map((w, i) => (
          <div key={i} className={s.card}><span className={s.thumb} /><div><L w={w} strong={i === 0} /><L w={w - 25} /></div></div>
        ))}
      </div>}
      {compact && <div className={s.tabBar}><span className={s.tabActive} /><span /><span /><span /></div>}
    </div>
  );
}

function Shop({ compact }: { compact?: boolean }) {
  const items = compact ? 2 : 4;
  return (
    <Shell compact={compact}>
      <div className={s.shopHero}><L w={46} strong /><L w={30} /><span className={s.pill} /></div>
      <div className={s.productGrid} style={{ gridTemplateColumns: `repeat(${compact ? 2 : 4}, 1fr)` }}>
        {Array.from({ length: items }).map((_, i) => (
          <div key={i} className={s.product}>
            <span className={s.productImg} style={{ opacity: 0.45 + i * 0.15 }} />
            <L w={70} /><L w={40} strong />
          </div>
        ))}
      </div>
      <span className={s.chatBubble}>AI</span>
    </Shell>
  );
}

function Dashboard({ compact }: { compact?: boolean }) {
  return (
    <Shell compact={compact}>
      <div className={s.withSide}>
        {!compact && <div className={s.side}>{[60, 75, 50, 68, 55].map((w, i) => <L key={i} w={w} strong={i === 1} />)}</div>}
        <div className={s.main}>
          <div className={s.kpis}>
            {(compact ? ["7M+"] : ["7M+", "9", ""]).map((k, i) => <div key={i} className={s.kpi}><L w={50} />{k ? <b>{k}</b> : <L w={70} strong />}</div>)}
          </div>
          <svg className={s.chart} viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 48 L20 40 L40 44 L60 30 L80 34 L100 22 L120 26 L140 14 L160 18 L180 8 L200 12 L200 60 L0 60Z" className={s.area} />
            <path d="M0 48 L20 40 L40 44 L60 30 L80 34 L100 22 L120 26 L140 14 L160 18 L180 8 L200 12" className={s.stroke} />
          </svg>
          {Array.from({ length: compact ? 3 : 4 }).map((_, i) => (
            <div key={i} className={s.row}><span className={i === 1 ? s.dotWarn : s.dotOk} /><L w={34} /><L w={18} /><span className={s.spacer} /><L w={12} strong /></div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function Segments({ compact }: { compact?: boolean }) {
  return (
    <Shell compact={compact}>
      <div className={s.chips}>{["Dealer", "Zone", "Date"].slice(0, compact ? 2 : 3).map(c => <span key={c} className={s.chip}>{c}</span>)}</div>
      <div className={s.segWrap}>
        <div className={s.bars}>{[40, 72, 55, 90, 64, 80, 48].slice(0, compact ? 5 : 7).map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}</div>
        {!compact && <div className={s.donut} />}
      </div>
      <div className={s.row}><span className={s.dotOk} /><L w={40} /><span className={s.spacer} /><span className={s.pill} /></div>
    </Shell>
  );
}

function MapScreen({ compact }: { compact?: boolean }) {
  return (
    <Shell compact={compact}>
      <div className={s.withSide}>
        <div className={s.map}>
          <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M0 30 H200 M0 70 H200 M0 100 H200 M40 0 V120 M110 0 V120 M160 0 V120 M0 120 L120 0" className={s.streets} />
            <path d="M20 100 C 50 90, 60 60, 90 58 S 140 40, 175 20" className={s.route} />
            <circle cx="20" cy="100" r="5" className={s.stop} />
            <circle cx="175" cy="20" r="5" className={s.stop} />
            <circle cx="92" cy="57" r="7" className={s.bus} />
          </svg>
        </div>
        {!compact && <div className={s.sidePanel}>
          {[0, 1, 2].map(i => <div key={i} className={s.trip}><span className={i === 0 ? s.dotOk : s.dotIdle} /><div><L w={80} strong /><L w={55} /></div></div>)}
        </div>}
      </div>
    </Shell>
  );
}

function Calendar({ compact }: { compact?: boolean }) {
  const days = compact ? 21 : 35;
  const events: Record<number, number> = { 2: 1, 5: 2, 8: 1, 11: 3, 15: 1, 17: 2, 22: 1, 24: 2, 29: 1, 31: 3 };
  return (
    <Shell compact={compact}>
      <div className={s.calHead}><L w={30} strong /><span className={s.spacer} /><span className={s.pill} /></div>
      <div className={s.calGrid} style={{ gridTemplateColumns: `repeat(7, 1fr)` }}>
        {Array.from({ length: days }).map((_, i) => (
          <div key={i} className={s.day}>
            {events[i] && <span className={s.event} data-tone={events[i]} />}
          </div>
        ))}
      </div>
    </Shell>
  );
}

function Inventory({ compact }: { compact?: boolean }) {
  return (
    <Shell compact={compact}>
      <div className={s.withSide}>
        <div className={s.main}>
          {Array.from({ length: compact ? 4 : 5 }).map((_, i) => (
            <div key={i} className={s.row}>
              <span className={s.barcode} />
              <L w={30} strong={i === 0} />
              <span className={s.spacer} />
              <span className={i === 2 ? s.badgeWarn : s.badge} />
            </div>
          ))}
        </div>
        {!compact && <div className={s.sidePanel}>
          <span className={s.deviceIcon} />
          <L w={80} strong /><L w={60} />
          <div className={s.timeline}>{[0, 1, 2].map(i => <span key={i} />)}</div>
        </div>}
      </div>
    </Shell>
  );
}

function Files({ compact }: { compact?: boolean }) {
  return (
    <Shell compact={compact}>
      <div className={s.search}><L w={40} /></div>
      <div className={s.folderGrid} style={{ gridTemplateColumns: `repeat(${compact ? 2 : 4}, 1fr)` }}>
        {Array.from({ length: compact ? 4 : 8 }).map((_, i) => (
          <div key={i} className={s.folder} style={{ opacity: 1 - (i % 4) * 0.12 }}><span className={s.folderTab} /><L w={60} /></div>
        ))}
      </div>
    </Shell>
  );
}

const screens: Record<ScreenKind, (p: { compact?: boolean }) => React.ReactElement> = {
  shop: Shop, dashboard: Dashboard, segments: Segments, map: MapScreen, calendar: Calendar, inventory: Inventory, files: Files,
};

export function Screen({ kind, compact }: { kind: ScreenKind, compact?: boolean }) {
  const C = screens[kind];
  return <C compact={compact} />;
}

/** Laptop with a phone leaning against it. Purely decorative. */
export function Devices({ kind }: { kind: ScreenKind }) {
  return (
    <div className={s.devices} aria-hidden="true">
      <div className={s.laptop}>
        <div className={s.laptopScreen}><Screen kind={kind} /></div>
        <div className={s.laptopBase} />
      </div>
      <div className={s.phone}>
        <div className={s.phoneScreen}><Screen kind={kind} compact /></div>
      </div>
    </div>
  );
}

/** A small floating window used in the hero collage. */
export function Tile({ kind, className }: { kind: ScreenKind, className?: string }) {
  return (
    <div className={`${s.tile} ${className ?? ""}`} aria-hidden="true">
      <div className={s.tileBar}><span /><span /><span /></div>
      <Screen kind={kind} />
    </div>
  );
}
