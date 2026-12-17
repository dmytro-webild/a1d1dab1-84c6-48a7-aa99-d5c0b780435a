import { motion, useReducedMotion } from "motion/react";
import { Mail, Wrench, Zap, CheckCircle2 } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

export default function DivisionsTwoPaths() {
  const reduce = useReducedMotion();

  return (
    <section id="divisions" className="relative bg-background py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[52rem] flex-col items-center text-center">
          <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">
            Two Distinct Solutions
          </p>
          <TerminalTitleSweep
            text="Our Business Divisions"
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[16em] text-balance text-center text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-center text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground [overflow-wrap:anywhere]">
            Select your requirement path below for dedicated material estimates and direct support.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-2">
          {/* Path 1: Plumbing Materials */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="relative flex flex-col overflow-hidden rounded-[calc(var(--radius-card)*0.85)] border border-border bg-[color-mix(in_srgb,var(--foreground)_5%,var(--background))] p-[clamp(1.5rem,4vw,3.25rem)] shadow-sm transition-all hover:border-accent/60"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/20 text-foreground border border-accent/40">
                <Wrench className="size-5 stroke-[2.2]" />
              </div>
              <div>
                <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Firm Est. 1994
                </span>
                <h3 className="text-[length:var(--text-h3)] font-semibold leading-tight text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                  Murthy Industries
                </h3>
              </div>
            </div>

            <p className="mt-4 text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              Manufacturers and stockists of plumbing and sanitary products since 1994. Authorised stockist of Sudhakar Pipes and Fittings.
            </p>

            <ul className="mt-6 flex flex-col gap-3 border-t border-border pt-5 text-[length:var(--text-body)] text-foreground">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-foreground" />
                <span>PVC, UPVC, CPVC, SWR, HDPE & PPR pipes & fittings</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-foreground" />
                <span>Water storage tanks, valves & PTMT faucets</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-foreground" />
                <span>Sanitary ware, CP fittings, FRP covers & gratings up to E600</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-foreground" />
                <span>In-house manufactured Pipe Centralizers & custom job works</span>
              </li>
            </ul>

            <div className="mt-auto pt-8">
              <a
                href="mailto:murthyindustries.murthy@gmail.com"
                className="btn-primary min-h-[3.25rem] w-full tracking-[0.08em]"
              >
                <div className="btn-label flex items-center justify-center gap-2 font-mono text-[length:var(--text-small)]">
                  <Mail className="size-4 shrink-0" />
                  <span>Email Plumbing</span>
                </div>
              </a>
              <p className="mt-2.5 text-center font-mono text-[length:var(--text-small)] text-muted-foreground break-all">
                murthyindustries.murthy@gmail.com
              </p>
            </div>
          </motion.div>

          {/* Path 2: Electrical Solutions */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.15 }}
            className="relative flex flex-col overflow-hidden rounded-[calc(var(--radius-card)*0.85)] border border-border bg-[color-mix(in_srgb,var(--foreground)_5%,var(--background))] p-[clamp(1.5rem,4vw,3.25rem)] shadow-sm transition-all hover:border-accent/60"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/20 text-foreground border border-accent/40">
                <Zap className="size-5 stroke-[2.2]" />
              </div>
              <div>
                <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Sister Firm
                </span>
                <h3 className="text-[length:var(--text-h3)] font-semibold leading-tight text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                  Murthy Sales Corporation
                </h3>
              </div>
            </div>

            <p className="mt-4 text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              Sister firm handling electrical solutions, providing comprehensive wiring, power distribution, and modular electrical systems.
            </p>

            <ul className="mt-6 flex flex-col gap-3 border-t border-border pt-5 text-[length:var(--text-body)] text-foreground">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-foreground" />
                <span>Industrial & residential electrical wires & power cables</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-foreground" />
                <span>Electrical conduits, casing pipes & trunking channels</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-foreground" />
                <span>Modular switches, sockets, distribution boards & accessories</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent-foreground" />
                <span>Commercial & industrial electrical material supply</span>
              </li>
            </ul>

            <div className="mt-auto pt-8">
              <a
                href="mailto:murthysalescorp@gmail.com"
                className="btn-primary min-h-[3.25rem] w-full tracking-[0.08em]"
              >
                <div className="btn-label flex items-center justify-center gap-2 font-mono text-[length:var(--text-small)]">
                  <Mail className="size-4 shrink-0" />
                  <span>Email Electrical</span>
                </div>
              </a>
              <p className="mt-2.5 text-center font-mono text-[length:var(--text-small)] text-muted-foreground break-all">
                murthysalescorp@gmail.com
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

