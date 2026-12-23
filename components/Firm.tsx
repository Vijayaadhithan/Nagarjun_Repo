import { ArrowUpRight } from "lucide-react";
import { local, contactPath, slugs, name } from "@/lib/content";
import data from "@/lib/business.json";

const valuesTA = [
  "ஒவ்வொரு திட்டத்திலும் உயர்ந்த தரத்தைப் பேணுதல்.",
  "வெளிப்படையான தகவல் பரிமாற்றம் மற்றும் நேர்மை மூலம் நீண்டகால உறவுகளை உருவாக்குதல்.",
  "தரத்தைக் காத்து எங்கள் திறன்களையும் சேவைகளையும் வளர்த்தல்.",
  "வாடிக்கையாளர்களுக்கு நடைமுறைக்கு ஏற்ற, செலவு குறைந்த தொழில்நுட்பத் தீர்வுகளை வழங்குதல்.",
];
export function Firm({ ta }: { ta: boolean }) {
  const purpose = data.company.mission_vision_goals;
  return (
    <>
      <section className="wrap split pad about profile">
        <img
          className="photo"
          src="/studio.webp"
          alt={
            ta
              ? "கட்டிட மாதிரியும் வரைபடங்களும்"
              : "Scale model and plans on an engineer’s desk"
          }
        />
        <div>
          <div className="eyebrow">
            {ta ? "தலைமைப் பொறியாளர்" : "Lead engineer"}
          </div>
          <h2 lang="en">Er. U.T.S. Nagarjun</h2>
          <p className="credential">M.Tech., F.I.V., A.M.I.E.</p>
          <p className="lead">
            {ta
              ? "திருப்பூர் மாவட்டம், உடுமலைப்பேட்டையில் உள்ள நாகர்ஜுன் அண்ட் கோ. நிறுவனம் கட்டிடத் திட்ட அனுமதி, வடிவமைப்பு, கட்டமைப்பு, சொத்து மதிப்பீடு, மனைப்பிரிவு அனுமதி, கட்டிட உறுதிச் சான்று மற்றும் கட்டுமான சேவைகளை வழங்குகிறது."
              : "Nakarjun & Co. is an engineering consultancy based in Udumalpet, Tiruppur District, Tamil Nadu. The firm handles building plan approvals, architectural and structural design, property valuation, layout and land approvals, stability certification and civil construction."}
          </p>
          <p>
            {ta
              ? "நில உரிமையாளர்கள், கட்டுமான நிறுவனங்கள், வணிகர்கள் மற்றும் கல்வி நிறுவனங்களின் தேவைகளைப் புரிந்துகொண்டு, வரைபடம் மற்றும் தொழில்நுட்ப ஆவணங்களைத் தயாரித்து, அனுமதி நடைமுறையில் வழிகாட்டுகிறோம்."
              : "We work with property owners, builders, businesses and institutions. We begin by understanding the site and its intended use. Our team then prepares the technical drawings and documents, explains the approval process and helps with revisions."}
          </p>
          <a className="link" href={contactPath(ta)}>
            {ta ? "குழுவுடன் பேசுங்கள்" : "Speak with the team"}
            <ArrowUpRight />
          </a>
        </div>
      </section>
      <section className="workflow purpose">
        <div className="wrap pad split">
          <div>
            <h2>{ta ? "எங்கள் பணி" : "Our mission"}</h2>
            <p>
              {ta
                ? "வாடிக்கையாளர்கள் நம்பிக்கையுடன் திட்டமிடவும், அனுமதி பெறவும், வடிவமைத்துக் கட்டவும் துல்லியமான பொறியியல் சேவைகளை வழங்குவது எங்கள் பணி. நேர்மை, தொழில்நுட்பத் துல்லியம் மற்றும் உரிய நேரத்தில் உதவுவதற்கு முன்னுரிமை அளிக்கிறோம்."
                : purpose[1]}
            </p>
          </div>
          <div>
            <h2>{ta ? "எங்கள் தொலைநோக்கு" : "Our vision"}</h2>
            <p>
              {ta
                ? "தொழில்நுட்பத் திறன், புதுமையான தீர்வுகள் மற்றும் தொழில்முறை சேவை மூலம் தமிழகம் முழுவதும் நம்பிக்கையும் மதிப்பும் பெற்ற பொறியியல் ஆலோசனை நிறுவனமாக விளங்க விரும்புகிறோம்."
                : purpose[3]}
            </p>
          </div>
        </div>
      </section>
      <section className="wrap pad principles">
        <div>
          <div className="eyebrow">{ta ? "எங்கள் இலக்குகள்" : "Our goals"}</div>
          <h2>{ta ? "எங்கள் அணுகுமுறை" : "What guides our work"}</h2>
          <p className="lead">
            {ta
              ? "பாதுகாப்பான கட்டிடங்கள் மற்றும் முறையாகத் திட்டமிடப்பட்ட ஊர்களை உருவாக்க எங்கள் தொழில்நுட்ப அறிவைப் பயன்படுத்துகிறோம்."
              : "We use our engineering experience to help communities build safer buildings and plan how land, roads and shared spaces fit together."}
          </p>
        </div>
        <div>
          {purpose.slice(5).map((item, i) => {
            const [title, text] = item.split(" — ");
            return (
              <div className="principle" key={i}>
                <span className="micro">0{i + 1}</span>
                <div>
                  <h3>
                    {ta
                      ? [
                          "தரத்தைப் பேணுதல்",
                          "நம்பிக்கையை உருவாக்குதல்",
                          "பொறுப்பான வளர்ச்சி",
                          "பயனுள்ள தீர்வுகள்",
                        ][i]
                      : title}
                  </h3>
                  <p>{ta ? valuesTA[i] : text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="white specialties">
        <div className="wrap pad split">
          <div>
            <div className="eyebrow">
              {ta ? "தொழில்நுட்ப உதவி" : "Technical support"}
            </div>
            <h2>{ta ? "ஏற்கெனவே உள்ள கட்டிடங்கள்" : "Existing buildings"}</h2>
            <p className="lead">
              {ta
                ? "ஏற்கெனவே உள்ள கட்டிடத்தின் கட்டமைப்பு ஆய்வு அல்லது உறுதிச் சான்று தேவையா? கட்டிடத்தின் பயன்பாடு, இருப்பிடம் மற்றும் உங்களிடம் உள்ள வரைபடங்களுடன் எங்களைத் தொடர்புகொள்ளுங்கள்."
                : "If you need an existing building assessed or a stability certificate, tell us where the building is, how it is used and what drawings you have. The engineer can explain the scope of the assessment."}
            </p>
            <a className="link" href={local(ta, slugs[2])}>
              {name(2, ta)}
              <ArrowUpRight />
            </a>
          </div>
          <div className="claim">
            <strong>99%</strong>
            <h3>
              {ta
                ? "நிறுவனம் தெரிவித்த வெற்றி விகிதம்"
                : "Firm-reported success rate"}
            </h3>
            <p>
              {ta
                ? "நிறுவனம் இந்த எண்ணிக்கைக்கான காலவரம்பையோ கணக்கிடும் முறையையோ வெளியிடவில்லை. ஒவ்வொரு விண்ணப்பத்தையும் உரிய அதிகாரிகளே தீர்மானிக்கிறார்கள்."
                : "The firm’s published figure has no stated timeframe or calculation method. The relevant authority decides each application."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function ProjectTypes({ ta }: { ta: boolean }) {
  const kinds = ta
    ? [
        "குடியிருப்புகள்",
        "வணிகக் கட்டிடங்கள்",
        "தொழிற்சாலைகள்",
        "நிறுவனக் கட்டிடங்கள்",
        "நில மேம்பாடு",
      ]
    : [
        "Residential",
        "Commercial",
        "Industrial",
        "Institutional & public",
        "Land development",
      ];
  const examples = ta
    ? [
        "தனி வீடுகள், வில்லாக்கள் மற்றும் அடுக்குமாடிக் குடியிருப்புகள்.",
        "கடைகள், அலுவலகங்கள், காட்சியகங்கள் மற்றும் வணிக வளாகங்கள்.",
        "தொழிற்சாலைகள், கிடங்குகள் மற்றும் பணிமனைகள்.",
        "பள்ளிகள், கல்லூரிகள், மருத்துவமனைகள் மற்றும் பொதுக் கட்டிடங்கள்.",
        "குடியிருப்பு, வணிக மற்றும் அனுமதிக்கப்பட்ட கலப்புப் பயன்பாட்டு மனைப்பிரிவுகள்.",
      ]
    : [
        "Individual houses, villas, apartments and residential developments.",
        "Shops, offices, showrooms and commercial complexes.",
        "Factories, warehouses and workshops.",
        "Schools, colleges, healthcare facilities and public buildings.",
        "Residential layouts, commercial plots and permitted mixed-use developments.",
      ];
  return (
    <section className="wrap pad principles types">
      <div>
        <div className="eyebrow">{ta ? "எங்கள் அனுபவம்" : "Who we work with"}</div>
        <h2>{ta ? "திட்டங்களின் வகைகள்" : "Projects we support"}</h2>
        <p className="lead">
          {ta
            ? "வீட்டு உரிமையாளர்கள், கட்டுமான நிறுவனங்கள், தொழில் முனைவோர் மற்றும் கல்வி நிறுவனங்களுக்கான பொறியியல் உதவி."
            : "Homeowners, builders and organisations come to us at different stages, from assessing a parcel of land to reviewing a building already in use."}
        </p>
        <a className="link" href={local(ta, "projects")}>
          {ta ? "மாதிரி திட்டங்கள்" : "View concept studies"}
          <ArrowUpRight />
        </a>
      </div>
      <div>
        {kinds.map((kind, i) => (
          <a
            key={kind}
            className="principle"
            href={local(ta, slugs[[1, 0, 5, 2, 3][i]])}
          >
            <div>
              <h3>{kind}</h3>
              <p>{examples[i]}</p>
            </div>
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}
