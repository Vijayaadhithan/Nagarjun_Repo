"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { brand } from "@/lib/content";

const strokes = [
  "M3 52V17L22 5v7L9 20v32z",
  "M13 52V21l6-4 18 20V13l6-4v43l-24-26v26z",
  "M23 17L53 0v52h-6V10L27 22z",
  "M23 36l14 16H23z",
];

export default function Intro({ ta }: { ta: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!html.hasAttribute("data-opening")) return;
    const stage = ref.current!;
    const header = document.querySelector<HTMLElement>("header .brand")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    gsap.registerPlugin(Flip);
    let finished = false;
    const ctx = gsap.context(() => {});
    function done() {
      if (finished) return;
      finished = true;
      animation.revert();
      html.removeAttribute("data-opening");
      ctx.revert();
      window.dispatchEvent(new Event("studio-ready"));
    }
    const mobile = window.innerWidth <= 760;
    const animation = gsap.timeline({ onComplete: done });
    ctx.add(() => {
      const mark = stage.querySelector<HTMLElement>(".introMark")!;
      const word = stage.querySelector<HTMLElement>(".introWord")!;
      const lines = stage.querySelectorAll(".introLines path");
      const paths = stage.querySelectorAll(".introMark path");
      const nav = document.querySelectorAll("header .navitem, header .actions");
      animation
        .from(
          lines,
          {
            strokeDashoffset: 1,
            duration: 0.63,
            stagger: 0.03,
            ease: "power2.out",
          },
          0,
        )
        .to(
          paths,
          {
            strokeDashoffset: 0,
            stagger: 0.105,
            duration: 0.76,
            ease: "power2.inOut",
          },
          0.19,
        )
        .to(
          paths,
          { fillOpacity: 1, duration: 0.38, stagger: 0.045, strokeWidth: 0 },
          0.93,
        )
        .to(".introLines", { opacity: 0, duration: 0.48 }, 1.17)
        .fromTo(
          word,
          { opacity: 0, y: 9 },
          { opacity: 1, y: 0, duration: 0.36 },
          1.17,
        )
        .fromTo(
          ".introWord small",
          { opacity: 0, letterSpacing: ".29em" },
          { opacity: 1, letterSpacing: ".16em", duration: 0.34 },
          1.33,
        )
        .to(".introPaper, .skip", { opacity: 0, duration: 0.54 }, 1.98)
        .from(nav, { opacity: 0, y: -8, stagger: 0.039, duration: 0.28 }, 2.15)
        .from(
          document.querySelectorAll(".hero .copy, .hero .scroll"),
          { opacity: 0, y: 22, duration: 0.48, stagger: 0.05 },
          2.08,
        )
        .from(
          document.querySelector(".hero .compare"),
          { opacity: 0, duration: 0.42 },
          2.08,
        )
        .call(() => window.dispatchEvent(new Event("studio-reveal")), [], 2.13)
        .call(
          () => {
            // Fit only after the intro lettering has settled and fonts have loaded.
            for (const [from, to] of [
              [mark, header.children[0]],
              [word, header.children[1]],
            ] as const) {
              const fit = Flip.fit(from, to, { scale: true, getVars: true });
              if (fit)
                animation.to(
                  from,
                  { ...fit, duration: 0.73, ease: "power3.inOut" },
                  1.92,
                );
            }
          },
          [],
          1.89,
        )
        .to(stage, { duration: 0.01 }, 2.68);
      if (mobile) animation.timeScale(1.53);
      else animation.timeScale(1.07);
    }, stage);
    // Avoid a second timeline if React runs setup and teardown in development.
    stage.addEventListener("click", done);
    window.addEventListener("keydown", done);
    window.addEventListener("pagehide", done);
    window.addEventListener("resize", done);
    motion.addEventListener("change", done);
    const timer = window.setTimeout(done, mobile ? 2150 : 2970);
    return () => {
      animation.revert();
      ctx.revert();
      window.clearTimeout(timer);
      stage.removeEventListener("click", done);
      window.removeEventListener("keydown", done);
      window.removeEventListener("pagehide", done);
      window.removeEventListener("resize", done);
      motion.removeEventListener("change", done);
    };
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      className="intro"
      aria-label={ta ? "அறிமுகத்தைத் தவிர்க்க" : "Skip introduction"}
    >
      <span className="introPaper" />
      <span className="introCenter" aria-hidden="true">
        <span className="introMark">
          <svg
            className="introLines"
            viewBox="0 0 56 58"
            fill="none"
            stroke="currentColor"
            strokeWidth=".29"
          >
            {[
              "M-56 52H112 M-24 0H84",
              "M3 -19V71 M53 -19V71",
              "M-16 29L64 -20 M-11 37L73 -12",
              "M13 -7V67 M43 -7V67",
              "M-4 -9L63 65 M-6 1L57 71",
              "M-25 17H87 M-25 36H87",
              "M-.4 -3L6.4 3 M49.6 -3L56.4 3 M-.4 49L6.4 55 M49.6 49L56.4 55",
            ].map((d) => (
              <path key={d} d={d} pathLength="1" strokeDasharray="1" />
            ))}
          </svg>
          <svg viewBox="0 0 56 58" fillOpacity="0" strokeWidth=".55">
            {strokes.map((d, i) => (
              <path
                d={d}
                key={d}
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="1"
                stroke="currentColor"
                fill="currentColor"
                style={{ color: i < 2 ? "#0f4035" : "#b78d4b" }}
              />
            ))}
          </svg>
        </span>
        <span className="introWord">
          {brand}
          <small>Valuers · Consultants · Engineers</small>
        </span>
      </span>
      <span className="skip">
        {ta ? "தவிர்" : "Skip intro"} <span>↗</span>
      </span>
    </button>
  );
}
