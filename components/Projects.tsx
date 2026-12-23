"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { name, slugs, local } from "@/lib/content";
const concepts = [
  [
    "Courtyard home",
    "Residential",
    "villa",
    1,
    "A shaded balcony shelters the entrance. Deep eaves and timber screens temper afternoon light while the living spaces open onto the garden.",
  ],
  [
    "Office frontage",
    "Commercial",
    "commercial",
    2,
    "A regular column grid creates flexible office floors. Vertical fins shade the glazing and a recessed entrance gives pedestrians a sheltered approach.",
  ],
  [
    "Concrete frame",
    "Construction",
    "site",
    5,
    "A concrete frame study showing the relationship between columns, beams and slabs before walls and finishes are added.",
  ],
] as const;
const translated = [
  [
    "முற்றத்துடன் வீடு",
    "குடியிருப்பு",
    "நுழைவாயிலுக்கு நிழல் அளிக்கும் பால்கனி, வெயிலைக் கட்டுப்படுத்தும் மரத் திரைகள் மற்றும் தோட்டத்தை நோக்கிய அறைகள்.",
  ],
  [
    "அலுவலக முகப்பு",
    "வணிகம்",
    "சீரான தூண் அமைப்பு, நிழல் தரும் முகப்பு மற்றும் வசதியான நுழைவாயில்.",
  ],
  [
    "கான்கிரீட் சட்டகம்",
    "கட்டுமானம்",
    "சுவர்கள் கட்டுவதற்கு முன் தூண்கள், உத்திரங்கள் மற்றும் தளங்கள் இணையும் விதம்.",
  ],
];
export default function Projects({ ta }: { ta: boolean }) {
  const [current, set] = useState(0);
  return (
    <div className="gallery">
      <div className="filters">
        {concepts.map((c, i) => (
          <button key={i} aria-pressed={current === i} onClick={() => set(i)}>
            {ta ? translated[i][1] : c[1]}
          </button>
        ))}
      </div>
      {concepts.map(
        ([title, , image, s, desc], i) =>
          current === i && (
            <div key={i} className="split study">
              <img className="photo" src={"/" + image + ".webp"} alt={title} />
              <div>
                <div className="eyebrow">
                  {ta ? "மாதிரி" : "Concept"} 0{i + 1}
                </div>
                <h2>{ta ? translated[i][0] : title}</h2>
                <p className="lead">{ta ? translated[i][2] : desc}</p>
                <a className="link" href={local(ta, slugs[s])}>
                  {name(s, ta)}
                  <ArrowUpRight />
                </a>
              </div>
            </div>
          ),
      )}
    </div>
  );
}
