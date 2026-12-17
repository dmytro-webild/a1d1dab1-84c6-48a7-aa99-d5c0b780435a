import { motion, useReducedMotion } from "motion/react";
import { Mail } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const BASE_URL = "https://bestplumb.in/wp-content/uploads/";

type ProductBrand = {
  name: string;
  logoFilename?: string;
  badge?: string;
  description: string;
};

type ProductGroup = {
  id: string;
  title: string;
  firm: string;
  email: string;
  emailButtonLabel: string;
  description: string;
  icon: string;
  brands: ProductBrand[];
};

const productGroups: ProductGroup[] = [
  {
    id: "electrical-products",
    title: "Electrical Solutions",
    firm: "Murthy Sales Corporation",
    email: "murthysalescorp@gmail.com",
    emailButtonLabel: "Email Electrical",
    icon: "⚡",
    description: "Industrial and residential wires, cables, conduits, modular switches, and power distribution systems.",
    brands: [
      {
        name: "Legrand",
        logoFilename: "2026/07/Legrand-logo.jpg",
        description: "Modular switches, MCBs and protection devices, distribution boards, switchgear, cable management, data cabling, door phones, industrial sockets.",
      },
      {
        name: "Norisys",
        logoFilename: "2026/12/norisys-logo.png",
        description: "CUBE and SQUARE series switches, sockets, fan regulators, cover plates.",
      },
      {
        name: "Goldmedal",
        logoFilename: "2026/07/golmedal-1.png",
        description: "Ceiling, table, pedestal, wall, personal and exhaust fans.",
      },
      {
        name: "Marley",
        logoFilename: "2026/12/marley-logo.png",
        description: "Large industrial ceiling fans (HVLS), mobile and mist fans, industrial exhaust fans.",
      },
      {
        name: "Polycab",
        description: "Wires and cables.",
      },
    ],
  },
  {
    id: "plumbing-products",
    title: "Plumbing Materials",
    firm: "Murthy Industries",
    email: "murthyindustries.murthy@gmail.com",
    emailButtonLabel: "Email Plumbing",
    icon: "💧",
    description: "Authorised stockist of Sudhakar pipes and fittings, CPVC, uPVC, SWR, HDPE, PPR pipes, tanks, and valves.",
    brands: [
      {
        name: "Sudhakar",
        logoFilename: "2026/07/sudhakar.png",
        badge: "Authorised Stockist",
        description: "Authorised stockist of Sudhakar pipes and fittings.",
      },
      {
        name: "Astral",
        logoFilename: "2026/07/Astral-Pipes-Logo-PNG-SVG-Vector-1.png",
        description: "CPVC and lead-free uPVC plumbing, drainage including low-noise, underground, agriculture and cable protection pipes.",
      },
      {
        name: "Waterflo",
        logoFilename: "2026/07/waterflo.jpeg",
        description: "CPVC, uPVC, SWR, underground, agriculture and column pipes, solvent cement.",
      },
      {
        name: "Aquatech",
        logoFilename: "2026/07/aqua.png",
        description: "Water and septic tanks, HDPE pipes, hoses, ball valves.",
      },
      {
        name: "Supreme & Sintex",
        description: "Water storage tanks.",
      },
      {
        name: "Made by Murthy Industries",
        badge: "In-House Job Works",
        description: "Pipe centralizers, customised diameter PVC pipes, perforation and slotting job works, PVC chamfer strips.",
      },
    ],
  },
  {
    id: "sanitary-products",
    title: "Sanitary Ware & CP Fittings",
    firm: "Murthy Industries",
    email: "murthyindustries.murthy@gmail.com",
    emailButtonLabel: "Email Sanitary",
    icon: "🛁",
    description: "Sanitaryware, faucets, showers, vanities, water heaters, PTMT products, and FRP manhole covers.",
    brands: [
      {
        name: "Parryware",
        logoFilename: "2026/12/parryware-logo.png",
        description: "Sanitaryware, faucets, showers, vanities, water heaters, pipes and fittings.",
      },
      {
        name: "Aquatech",
        logoFilename: "2026/07/aqua.png",
        description: "Flush tanks, seat covers, taps.",
      },
      {
        name: "PTMT and FRP Products",
        description: "PTMT faucets, FRP manhole covers and gratings up to E600, gully covers.",
      },
    ],
  },
];

export default function ProductsSection() {
  const reduce = useReducedMotion();

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="products" aria-label="Products Section" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mx-auto flex max-w-[56rem] flex-col items-center text-center">
          <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">
            Comprehensive Inventory
          </p>
          <TerminalTitleSweep
            text="Products & Brand Portfolio"
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[18em] text-balance text-center text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[42rem] text-pretty text-center text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground [overflow-wrap:anywhere]">
            Browse product categories supplied by Murthy Industries and Murthy Sales Corporation across Electrical, Plumbing, and Sanitary applications.
          </p>

          {/* Jump Buttons at top */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="w-full text-center font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground sm:w-auto">
              Jump to Category:
            </span>
            {productGroups.map((group) => (
              <button
                key={`jump-${group.id}`}
                onClick={() => handleJump(group.id)}
                type="button"
                className="btn-secondary flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono"
              >
                <span aria-hidden="true">{group.icon}</span>
                <span>{group.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Groups */}
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] flex flex-col gap-[clamp(2rem,4vw,3.5rem)]">
          {productGroups.map((group) => (
            <div
              key={group.id}
              id={group.id}
              className="scroll-mt-28 relative flex flex-col overflow-hidden rounded-[calc(var(--radius-card)*0.85)] border border-border bg-[color-mix(in_srgb,var(--foreground)_5%,var(--background))] p-[clamp(1.5rem,4vw,3.25rem)] shadow-sm transition-all"
            >
              {/* Group Header */}
              <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" role="img" aria-label={group.title}>{group.icon}</span>
                    <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] bg-accent/20 text-foreground border border-accent/40 rounded-full px-3 py-1">
                      {group.firm}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[length:var(--text-h2)] font-semibold leading-tight text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1.5 self-start md:items-end md:self-auto shrink-0 w-full sm:w-auto">
                  <a
                    href={`mailto:${group.email}`}
                    className="btn-primary min-h-[2.5rem] tracking-[0.05em] sm:tracking-[0.08em] w-full sm:w-auto px-4"
                  >
                    <div className="btn-label flex items-center justify-center gap-2 font-mono text-xs sm:text-[length:var(--text-small)] whitespace-nowrap">
                      <Mail className="size-3.5 shrink-0" />
                      <span>{group.emailButtonLabel}</span>
                    </div>
                  </a>
                  <a
                    href={`mailto:${group.email}`}
                    className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground [overflow-wrap:anywhere] break-all max-w-full text-left md:text-right"
                  >
                    {group.email}
                  </a>
                </div>
              </div>

              {/* Brands Grid */}
              <div className="mt-8 grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3">
                {group.brands.map((brand, brandIdx) => {
                  const logoUrl = brand.logoFilename ? `${BASE_URL}${brand.logoFilename}` : null;
                  return (
                    <motion.div
                      key={`${group.id}-${brand.name}-${brandIdx}`}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: brandIdx * 0.08 }}
                      className="relative flex flex-col rounded-[calc(var(--radius-card)*0.6)] border border-border bg-background p-5 shadow-xs transition-all hover:border-accent/60"
                    >
                      {/* Logo Tile or Name Header */}
                      {logoUrl ? (
                        <div className="flex h-24 w-full items-center justify-center rounded-[var(--radius-image)] bg-white p-4 shadow-xs border border-border/60 mb-4">
                          <img
                            src={logoUrl}
                            alt={`${brand.name} logo`}
                            loading="lazy"
                            decoding="async"
                            className="max-h-14 w-auto max-w-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="flex h-24 w-full items-center justify-center rounded-[var(--radius-image)] bg-[color-mix(in_srgb,var(--foreground)_5%,var(--background))] border border-border p-4 mb-4 text-center">
                          <span className="font-mono text-[length:var(--text-body)] font-bold uppercase tracking-[var(--label-tracking)] text-foreground">
                            {brand.name}
                          </span>
                        </div>
                      )}

                      {/* Brand Title & Badge */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="text-[length:var(--text-h3)] font-semibold text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                          {brand.name}
                        </h4>
                        {brand.badge && (
                          <span className="rounded-full bg-accent/20 px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground border border-accent/40 whitespace-nowrap">
                            {brand.badge}
                          </span>
                        )}
                      </div>

                      {/* Product Description */}
                      <p className="text-[length:var(--text-body)] leading-[1.45] text-muted-foreground mt-1">
                        {brand.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Special Line below Sanitary Group */}
              {group.id === "sanitary-products" && (
                <div className="mt-8 rounded-[var(--radius-image)] border border-border bg-background p-4 text-center">
                  <p className="text-[length:var(--text-body)] font-medium text-foreground tracking-wide">
                    We also deal in <span className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4">Hindware</span>, <span className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4">Jaguar</span> and <span className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4">Johnson</span>.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
