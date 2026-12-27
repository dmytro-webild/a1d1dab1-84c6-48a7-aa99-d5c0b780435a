import { useEffect, useRef, useState } from "react";

const FILES = import.meta.glob<{ default: string }>("../pics/*.ts");

export default function Pic({ name, alt }: { name: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [src, setSrc] = useState<string>();
  useEffect(() => {
    let on = true;
    const io = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      io.disconnect();
      FILES[`../pics/${name}.ts`]?.().then((m) => { if (on) setSrc(m.default); });
    }, { rootMargin: "800px" });
    if (ref.current) io.observe(ref.current);
    return () => { on = false; io.disconnect(); };
  }, [name]);
  return <img ref={ref} src={src} alt={alt} />;
}
