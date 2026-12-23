"use client";
import {
  ArrowDown,
  ArrowUpRight,
  Phone,
  ChevronLeft,
  ChevronRight,
  Award,
  Building2,
  UsersRound,
  DraftingCompass,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { call, phone } from "@/lib/content";
export function Compare({ ta }: { ta: boolean }) {
  const frame = useRef<HTMLDivElement>(null),
    active = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const el = frame.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    function sync(value: number) {
      if (input.current) input.current.value = String(Math.round(value));
      el.style.setProperty("--split", value + "%");
    }
    const progress = { value: 92 };
    const opening = document.documentElement.hasAttribute("data-opening");
    if (opening) sync(92);
    const tween = gsap.to(progress, {
      value: 37,
      paused: opening,
      duration: opening ? 1.2 : 1.45,
      ease: "power3.out",
      onUpdate() {
        if (!active.current) sync(progress.value);
      },
    });
    function reveal() {
      tween.play();
    }
    window.addEventListener("studio-reveal", reveal);
    window.addEventListener("studio-ready", reveal);
    function scroll() {
      if (active.current || motion.matches || tween.isActive()) return;
      const y = el.getBoundingClientRect().top;
      if (y > -el.clientHeight)
        sync(Math.max(4, 37 + Math.min(0, y - 80) * 0.09));
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("studio-reveal", reveal);
      window.removeEventListener("studio-ready", reveal);
      tween.kill();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  function change(n: number) {
    active.current = true;
    frame.current?.style.setProperty("--split", n + "%");
  }
  return (
    <div className="compare" ref={frame}>
      <img
        className="clip"
        fetchPriority="high"
        sizes="(max-width: 760px) 100vw, 61vw"
        srcSet="/villa-small.webp 840w, /villa.webp 1536w"
        src="/villa.webp"
        alt={
          ta
            ? "வீட்டின் மாதிரி தோற்றம்"
            : "Concept rendering of a modern two-storey villa in Tamil Nadu"
        }
      />
      <img
        fetchPriority="high"
        className="ink"
        sizes="(max-width: 760px) 100vw, 61vw"
        srcSet="/drawing-small.webp 840w, /drawing.webp 1536w"
        src="/drawing.webp"
        alt=""
      />
      <div className="marker">
        <span>
          <ChevronLeft />
          <ChevronRight />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        ref={input}
        defaultValue={37}
        onInput={(e) => change(+e.currentTarget.value)}
        aria-label={
          ta
            ? "வரைபடத்தையும் கட்டிடத்தையும் ஒப்பிடுக"
            : "Compare architectural drawing and finished villa"
        }
      />
    </div>
  );
}
export function Hero({ ta }: { ta: boolean }) {
  return (
    <section className="hero">
      <div className="wrap heroInner">
        <div className="copy">
          <div className="eyebrow">
            {ta ? "பொறியியல் ஆலோசனை" : "Engineering & Consultancy"}
          </div>
          <h1>
            {ta ? (
              <>
                வரைபடம் முதல்
                <br />
                <em>கட்டிடம் வரை.</em>
              </>
            ) : (
              <>
                From blueprint
                <br />
                to <em>reality.</em>
              </>
            )}
          </h1>
          <p>
            {ta
              ? "உடுமலைப்பேட்டையில் கட்டிட அனுமதி, வடிவமைப்பு, சொத்து மதிப்பீடு மற்றும் கட்டுமானப் பணிகளுக்கான நிபுணர் வழிகாட்டுதல்."
              : "Expert guidance in building approvals, architectural design, structural engineering and construction."}
          </p>
          <div className="buttons">
            <a className="btn" href="#services">
              {ta ? "சேவைகள்" : "Explore Services"}
              <ArrowUpRight />
            </a>
            <a href={call} className="btn outline">
              <Phone size={17} />
              {phone}
            </a>
          </div>
        </div>
        <Compare ta={ta} />
        <a className="scroll" href="#numbers">
          <span>
            <ArrowDown size={16} />
          </span>
          {ta ? "மேலும் அறிக" : "Scroll to explore"}
        </a>
      </div>
    </section>
  );
}
export function Numbers({ ta }: { ta: boolean }) {
  const area = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = area.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      observer.disconnect();
      el.querySelectorAll("b").forEach((b) => {
        let n = Number(b.dataset.n);
        gsap.fromTo(
          { value: n },
          { value: 0 },
          {
            value: n,
            duration: 1,
            ease: "power3.out",
            onUpdate: function () {
              b.textContent = Math.round(
                this.targets()[0].value,
              ).toLocaleString("en-US");
            },
          },
        );
      });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      id="numbers"
      aria-label="Firm-reported figures"
      className="numbers"
    >
      <div className="wrap" ref={area}>
        {[Award, Building2, UsersRound, DraftingCompass].map((Icon, i) => (
          <div className="metric" key={i}>
            <Icon strokeWidth={1.2} />
            <div>
              <strong>
                <b data-n={[15, 500, 1000, 10][i]}>
                  {["15", "500", "1,000", "10"][i]}
                </b>
                <span>+</span>
              </strong>
              <div>
                {
                  (ta
                    ? [
                        "ஆண்டுகள் அனுபவம்",
                        "நிறைவு செய்த திட்டங்கள்",
                        "வாடிக்கையாளர்கள்",
                        "பொறியியல் சேவைகள்",
                      ]
                    : [
                        "Years of Experience",
                        "Projects Completed",
                        "Happy Clients",
                        "Engineering Services",
                      ])[i]
                }
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
