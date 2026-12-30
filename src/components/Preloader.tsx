import { useEffect, useRef, useState, type CSSProperties } from "react";

// Animation d'entrée reprise de godwinakp : le nom s'anime, puis le rideau se lève en vague.
type Shape = [y: number, cy: number, ey: number, dy: number];
const START: Shape = [1005, 995, 995, 5];
const MID: Shape = [502, 272, 272, 230];
const END: Shape = [2, 1, 1, 1];

// Repères en millisecondes depuis l'ouverture de la page.
const NAME_OUT = 4500;
const WAVE = 5000;
const LIFT = 6000;
const DONE = 6500;

const path = ([y, cy, ey, dy]: Shape) => `M0 ${y}S175 ${cy} 500 ${ey}s500 ${dy} 500 ${dy}V0H0Z`;
const mix = (a: Shape, b: Shape, k: number) => a.map((v, i) => v + (b[i] - v) * k) as Shape;

function shapeAt(ms: number): Shape {
  if (ms < WAVE) return START;
  if (ms < WAVE + 500) return mix(START, MID, ((ms - WAVE) / 500) ** 2);
  if (ms < LIFT) return mix(MID, END, 1 - (1 - (ms - WAVE - 500) / 500) ** 2);
  return END;
}

export function Preloader({ name }: { name: string }) {
  const [visible, setVisible] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const wave = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!visible) return;
    const started = performance.now();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setInterval(() => {
      const ms = performance.now() - started;
      wave.current?.setAttribute("d", path(shapeAt(ms)));
      if (ms >= NAME_OUT) heading.current?.classList.add("is-out");
      if (ms >= LIFT) root.current?.classList.add("is-lift");
      if (ms >= DONE) setVisible(false);
    }, 16);
    return () => {
      window.clearInterval(timer);
      document.body.style.overflow = previous;
    };
  }, [visible]);

  if (!visible) return null;
  const letters = [...name];
  return (
    <div className="lx-preloader" ref={root} aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <path ref={wave} d={path(START)} />
      </svg>
      <div className="lx-preloader-heading" ref={heading}>
        <div className="lx-load-text" style={{ "--letters": letters.length } as CSSProperties}>
          {letters.map((letter, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              {letter}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
