"use client";
import dynamic from "next/dynamic";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Plus,
  Minus,
  FileCheck2,
  Printer,
} from "lucide-react";
import {
  local,
  slugs,
  name,
  brief,
  contactPath,
  stages,
  tamilStages,
  docs,
  tamilDocs,
} from "@/lib/content";
const Model = dynamic(() => import("./Model"), {
  ssr: false,
  loading: () => <img src="/drawing.webp" alt="" />,
});
const views = [1, 4, 3, 0, 5, 5];
export function Explorer({
  ta,
  initial = 0,
  single = false,
}: {
  ta: boolean;
  initial?: number;
  single?: boolean;
}) {
  const [selected, pick] = useState(initial),
    [stage, view] = useState(views[initial]);
  const area = useRef<HTMLDivElement>(null);
  const [seen, start] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(area.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={area} className={"explore " + (single ? "single" : "")}>
      {!single && (
        <div className="serviceList">
          {slugs.map((slug, i) => (
            <div key={slug} className={selected === i ? "selected" : ""}>
              <button
                aria-expanded={selected === i}
                onClick={() => {
                  pick(selected === i ? -1 : i);
                  view(views[i]);
                }}
              >
                <span className="micro">0{i + 1}</span>
                {name(i, ta)}
                {selected === i ? <Minus /> : <Plus />}
              </button>
              {selected === i && (
                <div className="serviceDetails">
                  <p>{brief(i, ta)}</p>
                  <a className="link" href={local(ta, slug)}>
                    {ta ? "மேலும் அறிக" : "View service"}
                    <ArrowUpRight />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="model draft">
        <div className="micro">
          3D &nbsp; / &nbsp; {ta ? "கட்டிட மாதிரி" : "Building explorer"}
        </div>
        {seen ? (
          <Model
            ta={ta}
            stage={stage}
            valuation={selected === 4 && stage === 5}
          />
        ) : (
          <img src="/drawing.webp" alt="" />
        )}
        <div className="layers">
          {(ta ? tamilStages : stages).map((label, i) => (
            <button
              key={label}
              aria-pressed={stage === i}
              onClick={() => view(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
export function Checklist({ ta, index }: { ta: boolean; index: number }) {
  const [checked, tick] = useState<number[]>([]);
  const entries = (ta ? tamilDocs : docs)[index];
  return (
    <section className="checklist">
      <div className="micro">
        <FileCheck2 />
        {ta ? "ஆலோசனைக்கு முன்" : "Before your consultation"}
      </div>
      <h3 className="printOnly">{name(index, ta)}</h3>
      <h3>{ta ? "தயார் செய்ய வேண்டியவை" : "What to bring"}</h3>
      <p>
        {ta
          ? "உங்களிடம் உள்ளவற்றை மட்டும் கொண்டு வாருங்கள். தேவைகள் திட்டத்தைப் பொறுத்து மாறும்."
          : "Gather what you have. The engineer will confirm the requirements for your property."}
      </p>
      {entries.map((item, i) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={checked.includes(i)}
            onChange={(e) =>
              tick(
                e.target.checked
                  ? [...checked, i]
                  : checked.filter((a) => a !== i),
              )
            }
          />
          {item}
        </label>
      ))}
      <div className="checkEnd">
        <span>
          {checked.length} / {entries.length} {ta ? "தயார்" : "ready"}
        </span>
        <button onClick={() => window.print()}>
          <Printer size={15} /> {ta ? "அச்சிடு" : "Print checklist"}
        </button>
      </div>
    </section>
  );
}
export function Finder({ ta }: { ta: boolean }) {
  const [choice, choose] = useState(-1);
  const options = ta
    ? [
        "புதிய வீடு கட்ட",
        "வரைபட அனுமதி பெற",
        "மனைப்பிரிவு அமைக்க",
        "சொத்து மதிப்பீடு பெற",
        "வணிக கட்டிடம் வடிவமைக்க",
        "கட்டுமானத்தை தொடங்க",
        "கட்டமைப்பு வரைபடம் பெற",
        "பொது ஆலோசனை பெற",
      ]
    : [
        "Plan a new home",
        "Get a building plan approved",
        "Develop a plot of land",
        "Get a property valued",
        "Design a commercial building",
        "Start construction",
        "Get structural drawings",
        "I’m not sure yet",
      ];
  const match = [[1, 0, 2], [0], [3], [4], [1, 2], [5], [2], []][choice] || [];
  return (
    <div id="finder" className="finder">
      <div>
        <div className="eyebrow">{ta ? "சேவைத் தேர்வு" : "Service finder"}</div>
        <h2>{ta ? "என்ன செய்ய விரும்புகிறீர்கள்?" : "What are you planning?"}</h2>
      </div>
      <div>
        <div className="select">
          <select
            aria-label="Project goal"
            value={choice}
            onChange={(e) => choose(+e.target.value)}
          >
            <option value="-1">
              {ta ? "தேர்வு செய்யவும்" : "Select your goal"}
            </option>
            {options.map((o, i) => (
              <option value={i} key={o}>
                {o}
              </option>
            ))}
          </select>
          <ChevronDown />
        </div>
        {choice >= 0 && (
          <div className="matches" aria-live="polite">
            {match.map((i, k) => (
              <a key={i} href={local(ta, slugs[i])}>
                {name(i, ta)}{" "}
                {k === 0 && <small>{ta ? "முதலில்" : "Start here"}</small>}
                <ArrowUpRight />
              </a>
            ))}
            <a href={contactPath(ta, match[0])}>
              {ta ? "ஆலோசனை பெற" : "Discuss my project"} <ArrowRight />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
export function Process({ ta }: { ta: boolean }) {
  const [step, set] = useState(0);
  const titles = ta
    ? ["ஆலோசனை", "கள ஆய்வு", "வடிவமைப்பு", "ஆவணங்கள்", "அனுமதி உதவி", "கட்டுமானம்"]
    : [
        "Consultation",
        "Site assessment",
        "Planning & design",
        "Documentation",
        "Approval support",
        "Construction",
      ];
  const text = ta
    ? [
        "தேவைகள், செலவுகள் மற்றும் கால வரம்பு பற்றி பேசுவோம்.",
        "நிலத்தின் அளவு, சாலை மற்றும் பயன்பாட்டை ஆராய்வோம்.",
        "கட்டிட வரைபடத்தையும் கட்டமைப்பையும் ஒருங்கிணைப்போம்.",
        "தேவையான வரைபடங்களையும் ஆவணங்களையும் தயார் செய்வோம்.",
        "விண்ணப்பம், விளக்கங்கள் மற்றும் திருத்தங்களுக்கு உதவுவோம்.",
        "ஒப்புதல் பெற்ற வரைபடங்களின் அடிப்படையில் பணிகளை ஒருங்கிணைப்போம்.",
      ]
    : [
        "Tell us what you want to build, where and when. We’ll identify the services your project needs.",
        "We review the site boundaries, access, available records and the intended use of the property.",
        "We develop the layout and elevations, then coordinate them with the structural design.",
        "We assemble technical drawings and supporting documents for your project.",
        "We help with submission, respond to technical queries and revise drawings when required.",
        "We coordinate work on site with the approved plans, from foundations through finishes.",
      ];
  return (
    <div className="process">
      <div>
        {titles.map((t, i) => (
          <button key={t} aria-pressed={step === i} onClick={() => set(i)}>
            0{i + 1}
            <span>{t}</span>
          </button>
        ))}
      </div>
      <p key={step} aria-live="polite">
        {text[step]}
      </p>
    </div>
  );
}
