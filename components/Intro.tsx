"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
// Clip along the white gaps in the original JPEG. The strokes reveal pixels
// from the artwork and never supply the lettering or its colour.
const letters = [
  {
    id: "n",
    region: "M0 0H65L211 156V326H0Z",
    stroke: "M225 317L25 95L186 172L42 20",
  },
  {
    id: "a",
    region: "M65 0H365L211 156Z",
    stroke: "M228 142L111 18H336L257 23L176 108",
  },
  {
    id: "c",
    region: "M365 0H430V326H211V156Z",
    stroke: "M340 160L399 98L353 49L235 166V288L315 192",
  },
];

export default function Intro({ ta }: { ta: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!html.hasAttribute("data-opening")) return;
    const stage = ref.current!;
    const header =
      document.querySelector<HTMLImageElement>("header .brand img")!;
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
      const lines = stage.querySelectorAll(".introLines path");
      const paths = stage.querySelectorAll(".introStroke");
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
            attr: { "stroke-dashoffset": 0 },
            stagger: 0.2,
            duration: 0.61,
            ease: "power2.inOut",
          },
          0.25,
        )
        .to(".introGrid", { opacity: 0, duration: 0.58 }, 1.18)
        .to(".introLines", { opacity: 0, duration: 0.36 }, 0.99)
        .to(
          ".introLetters",
          {
            attr: { transform: "translate(0 0)" },
            duration: 0.5,
            ease: "power3.inOut",
          },
          1.14,
        )
        .to(".introWord", { opacity: 1, duration: 0.29 }, 1.41)
        .to(
          ".introRule",
          { attr: { width: 1600 }, duration: 0.39, ease: "power2.inOut" },
          1.39,
        )
        .to(".introTagline", { opacity: 1, duration: 0.21 }, 1.6)
        // Use the single, unmasked image for the move into the header.
        .set(".introMark img", { opacity: 1 }, 1.82)
        .set(".introMark svg", { visibility: "hidden" }, 1.82)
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
            const fit = Flip.fit(mark, header, { scale: true, getVars: true });
            if (fit)
              animation.to(
                mark,
                { ...fit, duration: 0.73, ease: "power3.inOut" },
                1.92,
              );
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
      <span className="introPaper">
        <span className="introGrid" />
      </span>
      <span className="introMark" aria-hidden="true">
        <svg viewBox="0 0 1600 452">
          <defs>
            <image
              id="introArt"
              href="/nakarjun-logo.jpg"
              width="1600"
              height="452"
            />
            {letters.map(({ id, region }) => (
              <clipPath key={id} id={`region-${id}`}>
                <path d={region} />
              </clipPath>
            ))}
            {letters.map(({ id, stroke }) => (
              <mask
                key={id}
                id={`reveal-${id}`}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="430"
                height="326"
              >
                <path
                  className="introStroke"
                  d={stroke}
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  stroke="white"
                  strokeWidth="68"
                  strokeLinejoin="round"
                  fill="none"
                />
              </mask>
            ))}
            <clipPath id="introName">
              <path d="M430 0H1600V242H920V326H430Z" />
            </clipPath>
            <clipPath id="introUnderline">
              <path d="M0 326H920V242H1600V370H0Z" />
            </clipPath>
            <clipPath id="introSweep">
              <rect className="introRule" width="0" height="370" />
            </clipPath>
            <clipPath id="introServices">
              <rect y="370" width="1600" height="82" />
            </clipPath>
          </defs>
          <g className="introLetters" transform="translate(586 65)">
            <g
              className="introLines"
              fill="none"
              stroke="#91a69d"
              strokeWidth="1.5"
            >
              {[
                "M-175 6H605 M-105 316H530",
                "M8 -100V370 M421 -100V370",
                "M-74 4L276 401 M-4 -60L290 245",
                "M134 245L450 -72 M161 376L514 4",
                "M211 -135V438 M-108 98H536",
                "M-3 -5L19 17 M410 -5L432 17 M200 305L222 327",
              ].map((d) => (
                <path key={d} d={d} pathLength="1" strokeDasharray="1" />
              ))}
            </g>
            {letters.map(({ id }) => (
              <g key={id} clipPath={`url(#region-${id})`}>
                <use href="#introArt" mask={`url(#reveal-${id})`} />
              </g>
            ))}
          </g>
          <use
            className="introWord"
            href="#introArt"
            clipPath="url(#introName)"
          />
          <g clipPath="url(#introSweep)">
            <use href="#introArt" clipPath="url(#introUnderline)" />
          </g>
          <use
            className="introTagline"
            href="#introArt"
            clipPath="url(#introServices)"
          />
        </svg>
        <img src="/nakarjun-logo.jpg" width="1600" height="452" alt="" />
      </span>
      <span className="skip">
        {ta ? "தவிர்" : "Skip intro"} <span>↗</span>
      </span>
    </button>
  );
}
