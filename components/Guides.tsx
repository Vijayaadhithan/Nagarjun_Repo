import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { Checklist, Explorer, Finder } from "./Explore";
import { local, name, slugs, contactPath } from "@/lib/content";
import {
  englishGuide,
  tamilGuide,
  tamilIntros,
  firmCopy,
  Chapter,
} from "@/lib/guides";
import { faqsTA } from "@/lib/faqs-ta";
import data from "@/lib/business.json";

export function Directory({ ta }: { ta: boolean }) {
  return (
    <section className="wrap directory pad">
      <div className="directoryGrid">
        {slugs.map((slug, i) => {
          const scope = (ta ? tamilGuide(i) : englishGuide(i)).find(
            (s) => s.id === "scope",
          )!;
          const goals = ta
            ? [
                "புதிய கட்டிடத்திற்கு அனுமதி பெற அல்லது வரைபடத்தைத் திருத்த.",
                "குடும்பம் அல்லது தொழிலுக்கேற்ற அறை அமைப்பைத் தேர்வு செய்ய.",
                "திட்டத்தின் அடித்தளம், தூண்கள் மற்றும் தளங்களுக்கான விவரங்களைப் பெற.",
                "மனைகளைப் பிரித்து சாலை, திறந்தவெளி மற்றும் வசதிகளைத் திட்டமிட.",
                "கடன், விற்பனை அல்லது பிற தேவைகளுக்கு மதிப்பீட்டு அறிக்கை பெற.",
                "ஒப்புதல் பெற்ற வரைபடத்திலிருந்து கட்டுமானத்தைத் தொடங்க.",
              ]
            : [
                "Prepare a new application or revise drawings after a request for changes.",
                "Work out how a home, office or campus will look and function before building begins.",
                "Get calculations, drawings and reinforcement details for a new structure or assess an existing one.",
                "Plan roads, plots and shared spaces before applying to develop land.",
                "Request a report for a loan, sale, insurance assessment or other official purpose.",
                "Take approved drawings through site preparation, construction and handover.",
              ];
          return (
            <article key={slug}>
              <div className="micro">0{i + 1}</div>
              <h2>{name(i, ta)}</h2>
              <p>{goals[i]}</p>
              <ul>
                {scope.entries.map((e) => (
                  <li key={e.label}>{e.label}</li>
                ))}
              </ul>
              <a className="link" href={local(ta, slug)}>
                {ta ? "விரிவாகப் பார்க்க" : "Explore this service"}{" "}
                <ArrowUpRight />
              </a>
            </article>
          );
        })}
      </div>
      <Finder ta={ta} />
    </section>
  );
}

function Section({ chapter }: { chapter: Chapter }) {
  const { id, title, entries } = chapter;
  const ordered = id === "process";
  return (
    <section id={id} className="chapter">
      <h2>{title}</h2>
      {ordered ? (
        <ol className="steps">
          {entries.map((e, k) => (
            <li key={k}>
              {e.label && <strong>{e.label}</strong>}
              <p>{e.text}</p>
            </li>
          ))}
        </ol>
      ) : (
        entries.map(({ label, text }, k) => {
          if (label)
            return (
              <div key={k} className="point">
                <h3>{label}</h3>
                <p>{text}</p>
              </div>
            );
          const bullet =
            (id === "basics" && k >= 2 && k < entries.length - 1) ||
            id === "projects";
          return (
            <p key={k} className={bullet ? "spec" : ""}>
              {text}
            </p>
          );
        })
      )}
    </section>
  );
}
export function ServicePage({ ta, i }: { ta: boolean; i: number }) {
  const { blocks } = data.services[i];
  const faqs = ta ? faqsTA[i] : data.services[i].faqs;
  const sections = ta ? tamilGuide(i) : englishGuide(i);
  return (
    <div className="wrap pad">
      <div className="split serviceIntro">
        <div>
          <a className="eyebrow" href={local(ta, "services")}>
            {ta ? "சேவைகள்" : "Services"} &nbsp; / &nbsp; 0{i + 1}
          </a>
          <h1>{name(i, ta)}</h1>
          <p className="lead">
            {ta ? tamilIntros[i] : firmCopy(blocks[2].text)}
          </p>
          <div className="buttons">
            <a className="btn" href={contactPath(ta, i)}>
              {ta ? "ஆலோசனை பெற" : "Book Consultation"}
              <ArrowUpRight />
            </a>
            <a className="link" href="#scope">
              {ta ? "எங்கள் பணிகள்" : "What’s included"}
              <ArrowDown />
            </a>
          </div>
        </div>
        <Explorer single ta={ta} initial={i} />
      </div>
      <div className="detailsGrid">
        <div>
          {!ta && (
            <section className="chapter openingCopy">
              <div className="eyebrow">Service overview</div>
              <h2>{blocks[1].text}</h2>
              <p>{firmCopy(blocks[3].text)}</p>
            </section>
          )}
          <div className="guideLinks">
            {sections.map((c) => (
              <a key={c.id} href={"#" + c.id}>
                {c.title}
              </a>
            ))}
            {faqs.length > 0 && (
              <a href="#questions">{ta ? "கேள்விகள்" : "FAQs"}</a>
            )}
            <a href="#prepare">{ta ? "ஆவணங்கள்" : "What to bring"}</a>
          </div>
          {sections.map((c) => (
            <Section key={c.id} chapter={c} />
          ))}
          {faqs.length > 0 && (
            <>
              <h2 className="faq" id="questions">
                {ta ? "அடிக்கடி கேட்கப்படும் கேள்விகள்" : "Common questions"}
              </h2>
              {faqs.map((f) => (
                <details key={f.question}>
                  <summary>
                    {f.question}
                    <Plus />
                  </summary>
                  <p>{firmCopy(f.answer)}</p>
                </details>
              ))}
            </>
          )}
        </div>
        <div className="guideSide" id="prepare">
          <Checklist ta={ta} index={i} />
          <a className="btn" href={contactPath(ta, i)}>
            {ta ? "திட்டத்தைப் பற்றி பேசலாம்" : "Discuss this service"}
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </div>
  );
}
