"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const PATH =
  "M0 70 C 120 10, 200 110, 330 60 S 560 10, 680 62 S 900 110, 1000 50";

/** A gold thread that stitches itself across the page as you scroll; the dot is the needle. */
export function Thread() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const path = el.querySelector<SVGPathElement>("[data-thread]");
    const needle = el.querySelector<SVGCircleElement>("[data-needle]");
    if (!path || !needle) return;
    const len = path.getTotalLength();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      const place = (p: number) => {
        const pt = path.getPointAtLength(len * p);
        needle.setAttribute("cx", String(pt.x));
        needle.setAttribute("cy", String(pt.y));
      };
      place(0);
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 75%",
        end: "bottom 45%",
        scrub: 0.5,
        onUpdate: (self) => {
          path.style.strokeDashoffset = String(len * (1 - self.progress));
          place(self.progress);
        },
      });
      return () => st.kill();
    });

    // Reduced motion: show the finished thread.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      path.style.strokeDasharray = "none";
      needle.setAttribute("cx", "1000");
      needle.setAttribute("cy", "50");
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <svg
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="hidden h-24 w-full md:block"
      >
        <path
          d={PATH}
          fill="none"
          stroke="#b9c9c2"
          strokeOpacity="0.25"
          strokeWidth="2"
          strokeDasharray="3 9"
          strokeLinecap="round"
        />
        <path
          data-thread
          d={PATH}
          fill="none"
          stroke="#e6c57d"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle data-needle cx="0" cy="70" r="8" fill="#c99a3e" />
      </svg>
      <ol className="mt-8 grid gap-8 md:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t border-or pt-5">
            <span className="sr-only">Étape {i + 1} : </span>
            <h3 className="font-display text-2xl text-or-clair">{s.title}</h3>
            <p className="mt-2 text-brume">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
