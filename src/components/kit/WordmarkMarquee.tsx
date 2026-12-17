import type { CSSProperties } from "react";

export type WordmarkStyle = "spaced" | "serif" | "soft" | "condensed" | "pill" | "wide" | "serif-caps" | "caps";
export type Wordmark = { name: string; logoSrc?: string; note?: string; style?: WordmarkStyle };

const LOOK: Record<WordmarkStyle, string> = {
  spaced: "font-[family-name:var(--font-heading)] tracking-[0.12em]",
  serif: "font-[family-name:var(--font-heading)] text-[clamp(1.5rem,2.2vw,2.25rem)] tracking-[0.02em]",
  soft: "font-sans font-medium tracking-[-0.02em]",
  condensed: "font-[family-name:var(--font-heading)] font-black uppercase tracking-[0.04em]",
  pill: "rounded-full border border-border bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)] px-[0.75em] py-[0.25em] font-[family-name:var(--font-heading)] font-semibold uppercase tracking-wider text-[length:var(--text-body)]",
  wide: "font-[family-name:var(--font-heading)] font-black tracking-[-0.03em]",
  "serif-caps": "font-[family-name:var(--font-heading)] uppercase italic tracking-[0.06em]",
  caps: "font-[family-name:var(--font-heading)] font-semibold uppercase tracking-[0.08em]",
};

const WordmarkItem = ({ item }: { item: Wordmark }) => {
  const style = item.style ?? "pill";
  if (item.logoSrc) {
    return (
      <div className="inline-flex items-center gap-[0.75rem] whitespace-nowrap">
        <div className="inline-flex h-[3.25rem] min-w-[7rem] items-center justify-center rounded-xl bg-white px-4 py-2 shadow-sm border border-border/30">
          <img
            src={item.logoSrc}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="max-h-[2rem] w-auto max-w-[8.5rem] object-contain"
          />
        </div>
        {item.note && (
          <span className="rounded-full border border-accent/40 bg-accent/20 px-2.5 py-1 font-mono text-[0.65em] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
            {item.note}
          </span>
        )}
      </div>
    );
  }
  return (
    <div className={`inline-flex items-center gap-[0.5em] whitespace-nowrap text-[clamp(1.25rem,2vw,1.875rem)] ${LOOK[style]}`}>
      <p>{item.name}</p>
      {item.note && (
        <span className="rounded-full border border-accent/40 bg-accent/20 px-2.5 py-0.5 font-mono text-[0.55em] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground">
          {item.note}
        </span>
      )}
    </div>
  );
};

export default function WordmarkMarquee({ items, className = "", run = "35s" }: { items: Wordmark[]; className?: string; run?: string }) {
  return (
    <div className={`overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] ${className}`}>
      <ul style={{ "--run": run } as CSSProperties} className="flex w-max items-center animate-marquee">
        {[0, 1].map((copy) =>
          items.map((item, i) => (
            <li key={`${copy}-${i}`} aria-hidden={copy > 0 ? "true" : undefined} className="pr-[4vw] sm:pr-[6vw]">
              <WordmarkItem item={item} />
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
