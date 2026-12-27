import { cloud } from "./sample";
import { box, cyl, cylX, cylZ } from "./parts";
import type { ParticleSet } from "./types";
import { architecture } from "./architecture";

const pipeHero = (count: number) =>
  cloud((add) => {
    // Horizontal main pipe runs
    add(cylX(0.7, 9.0, 0, 0.4, 0, 32), 40);
    add(cylX(0.45, 8.5, 0, -0.8, -0.5, 24), 40);
    add(cylX(0.35, 7.5, 0, 1.5, 0.6, 24), 40);

    // Vertical riser pipes
    add(cyl(0.5, 0.5, 4.2, -2.5, 0.2, 0, 24), 40);
    add(cyl(0.4, 0.4, 3.8, 2.2, -0.1, -0.4, 24), 40);
    add(cyl(0.3, 0.3, 3.2, 0.5, 1.0, 0.3, 24), 40);

    // Pipe flanges & joints
    for (const x of [-3.2, -1.2, 0.8, 2.8]) {
      add(cylX(0.95, 0.18, x, 0.4, 0, 32), 40);
      add(cylX(0.68, 0.15, x - 0.5, -0.8, -0.5, 24), 40);
    }

    // In-house Pipe Centralizer ring
    const ringR = 1.35;
    add(cylX(ringR, 0.2, -0.5, 0.4, 0, 32), 40);
    add(cylX(ringR + 0.15, 0.08, -0.5, 0.4, 0, 32), 40);
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 3) {
      const y = 0.4 + Math.sin(a) * (ringR + 0.25);
      const z = Math.cos(a) * (ringR + 0.25);
      add(box(1.2, 0.1, 0.25, -0.5, y, z), 30);
    }

    // Valve wheel
    add(cylZ(0.65, 0.08, 0.5, 1.8, 0.6, 24), 40);
    add(cylZ(0.12, 0.6, 0.5, 1.2, 0.6, 24), 40);
  }, count, 0.45);

const pipeOverview = (count: number) =>
  cloud((add) => {
    for (let y = -1.8; y <= 1.8; y += 0.9) {
      add(cylX(0.3, 8.0, 0, y, 0, 20), 30);
      add(cylX(0.42, 0.12, -2.5, y, 0, 24), 40);
      add(cylX(0.42, 0.12, 2.5, y, 0, 24), 40);
    }
    for (const x of [-2.0, 0, 2.0]) {
      add(cyl(0.25, 0.25, 4.0, x, 0, 0, 20), 30);
    }
  }, count, 0.4);

const pipeScan = (count: number) =>
  cloud((add) => {
    add(cylX(0.6, 4.5, 0, 0, 0, 24), 40);
    add(cyl(0.5, 0.5, 2.5, 0, 1.25, 0, 24), 40);
    add(cylX(0.8, 0.15, -1.8, 0, 0, 24), 40);
    add(cylX(0.8, 0.15, 1.8, 0, 0, 24), 40);
    add(cyl(0.7, 0.15, 0, 2.4, 0, 24), 40);
    add(cyl(0.7, 0.08, 0, 2.8, 0, 24), 40);
  }, count, 0.4);

const pipeClose = (count: number) =>
  cloud((add) => {
    const pipeR = 0.8;
    add(cylX(pipeR, 5.0, 0, 0, 0, 28), 40);
    add(cylX(pipeR + 0.2, 0.25, -1.2, 0, 0, 32), 40);
    add(cylX(pipeR + 0.2, 0.25, 1.2, 0, 0, 32), 40);
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const cy = Math.sin(angle) * (pipeR + 0.4);
      const cz = Math.cos(angle) * (pipeR + 0.4);
      add(box(2.4, 0.12, 0.22, 0, cy, cz), 30);
    }
  }, count, 0.4);

export const pipes: ParticleSet = {
  id: "pipes",
  label: "Pipes & Plumbing",
  industries: ["plumbing", "pipes", "sanitary", "centralizers"],
  hero: pipeHero,
  overview: pipeOverview,
  scan: pipeScan,
  ambient: architecture.ambient,
  close: pipeClose,
  scanBox: true,
  heroLayout: "split",
};
