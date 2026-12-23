import Intro from "@/components/Intro";
import { Firm, ProjectTypes } from "@/components/Firm";
import { ServicePage, Directory } from "@/components/Guides";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Phone,
  Mail,
  Clock3,
} from "lucide-react";
import { Header, Logo } from "@/components/Header";
import { Hero, Numbers } from "@/components/Hero";
import { Explorer, Process } from "@/components/Explore";
import Contact from "@/components/Contact";
import Projects from "@/components/Projects";
import { mailReady } from "@/lib/mail";
import {
  local,
  name,
  brief,
  nav,
  labels,
  slugs,
  contactPath,
  call,
  phone,
  email,
  brand,
  articlePaths,
  articleTitles,
  articleTA,
} from "@/lib/content";
import data from "@/lib/business.json";

type Props = { params: Promise<{ slug?: string[] }> };
type Lang = { ta: boolean };
async function route({ params }: Props) {
  const { slug = [] } = await params;
  const ta = slug[0] === "ta",
    path = slug.slice(ta ? 1 : 0).join("/");
  const s = slugs.indexOf(path),
    a = articlePaths.indexOf(path),
    p = nav.indexOf(path);
  if (s < 0 && a < 0 && p < 0) notFound();
  const title =
    s >= 0
      ? name(s, ta)
      : a >= 0
        ? (ta ? articleTA : articleTitles)[a]
        : labels(ta)[p];
  return { ta, path, s, a, p, title };
}
export function generateStaticParams() {
  return [false, true].flatMap((ta) =>
    [...nav, ...slugs, ...articlePaths].map((path) => ({
      slug: [...(ta ? ["ta"] : []), ...path.split("/").filter(Boolean)],
    })),
  );
}
export async function generateMetadata(props: Props) {
  const { ta, title, path, p, s } = await route(props);
  return {
    title:
      p === 0
        ? ta
          ? "உடுமலைப்பேட்டை பொறியியல் ஆலோசனை"
          : "Engineering Consultants in Udumalpet"
        : title,
    description: s >= 0 ? brief(s, ta) : undefined,
    alternates: {
      canonical: local(ta, path),
      languages: { en: local(false, path), ta: local(true, path) },
    },
  };
}
function About({ ta }: Lang) {
  return (
    <section className="wrap split pad about">
      <img
        className="photo"
        src="/studio.webp"
        alt={
          ta
            ? "வரைபடமும் கட்டிட மாதிரியும்"
            : "Architectural model and drawings on a drafting table"
        }
        loading="lazy"
      />
      <div>
        <div className="eyebrow">{ta ? "நிறுவனம்" : "About the firm"}</div>
        <h2>
          {ta ? (
            "பொறியியல் நிபுணத்துவம், உள்ளூர் அனுபவம்."
          ) : (
            <>
              Engineering expertise.
              <br />
              <em>Local knowledge.</em>
            </>
          )}
        </h2>
        <p className="lead">
          {ta
            ? "உடுமலைப்பேட்டையை மையமாகக் கொண்டு, பொறியாளர் யு.டி.எஸ். நாகர்ஜுன் தலைமையில் வீட்டு உரிமையாளர்கள், கட்டுமான நிறுவனங்கள் மற்றும் வணிகங்களுக்கு திட்டமிடுதல் முதல் கட்டுமானம் வரை உதவுகிறோம். சொத்து மதிப்பீடு, கட்டமைப்பு ஆய்வு மற்றும் கட்டிட உறுதிச் சான்று சேவைகளும் வழங்குகிறோம்."
            : "Based in Udumalpet, we help clients plan buildings, navigate approvals and coordinate construction. Our work also covers land and building valuation, existing building assessments and stability certification."}
        </p>
        <h3>Er. U.T.S. Nagarjun</h3>
        <p className="credential">M.Tech., F.I.V., A.M.I.E.</p>
        <a className="link" href={local(ta, "about-us")}>
          {ta ? "மேலும் அறிக" : "More about us"}
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
function Insights({ ta, home = false }: Lang & { home?: boolean }) {
  return (
    <section className="wrap pad">
      {home && (
        <div className="heading">
          <div>
            <div className="eyebrow">{ta ? "கட்டுரைகள்" : "Insights"}</div>
            <h2>{ta ? "பொறியியல் குறிப்புகள்" : "Engineering notes"}</h2>
          </div>
          <a className="link" href={local(ta, "blog")}>
            {ta ? "அனைத்தும்" : "All insights"}
            <ArrowUpRight />
          </a>
        </div>
      )}
      <div className="cards">
        {articlePaths.map((path, i) => (
          <a className="card" key={path} href={local(ta, path)}>
            <figure>
              <img
                loading="lazy"
                src={"/" + ["commercial", "site", "studio"][i] + ".webp"}
                alt=""
              />
            </figure>
            <div className="micro">
              {ta ? "04 செப்டம்பர் 2026" : "04 September 2026"}
            </div>
            <h3>
              {ta ? articleTA[i] : articleTitles[i]}
              <ArrowUpRight />
            </h3>
          </a>
        ))}
      </div>
    </section>
  );
}
function Services({ ta }: Lang) {
  return (
    <section className="white" id="services">
      <div className="wrap pad">
        <div className="heading">
          <div>
            <div className="eyebrow">{ta ? "சேவைகள்" : "Our expertise"}</div>
            <h2>
              {ta ? (
                "பொறியியல் சேவைகள்"
              ) : (
                <>
                  Our <em>services</em>
                </>
              )}
            </h2>
          </div>
          <a href={local(ta, "services")} className="link">
            {ta ? "அனைத்து சேவைகளும்" : "All services"}
            <ArrowUpRight />
          </a>
        </div>
        <Explorer ta={ta} initial={1} />
        <div className="startHere">
          <span>
            {ta ? "உங்களுக்கு எந்தச் சேவை தேவை?" : "Unsure where to start?"}
          </span>
          <a className="link" href={local(ta, "services") + "#finder"}>
            {ta ? "சேவையைக் கண்டறிய" : "Find the right service"} <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
function Workflow({ ta }: Lang) {
  return (
    <section className="workflow">
      <div className="wrap pad">
        <div className="eyebrow">{ta ? "செயல்முறை" : "Our process"}</div>
        <h2>{ta ? "எப்படிச் செயல்படுகிறோம்" : "How we work"}</h2>
        <Process ta={ta} />
      </div>
    </section>
  );
}
function Feedback({ ta }: Lang) {
  const reviews = [
    "எங்கள் கட்டிட வரைபட அனுமதி செயல்முறை முழுவதும் சிறப்பாக வழிகாட்டினார்கள். தொழில்நுட்ப நிபுணத்துவமும் தெளிவான தகவல் தொடர்பும் பணியை எளிதாக்கின.",
    "ஒவ்வொரு விவரத்திலும் கவனம் செலுத்தி சரியான நேரத்தில் உதவினார்கள். வடிவமைப்பு முதல் கட்டமைப்பு வரை ஒவ்வொரு கட்டத்திலும் நம்பிக்கை அளித்தார்கள்.",
  ];
  return (
    <section className="quotes white">
      <div className="wrap pad">
        <div className="eyebrow">
          {ta ? "வாடிக்கையாளர்கள்" : "Client experiences"}
        </div>
        <div className="split">
          {data.company.testimonials.map((t, i) => (
            <blockquote key={i}>
              “{ta ? reviews[i] : t.text}”
              <cite>
                {t.name} &nbsp; · &nbsp;{" "}
                {ta ? ["குடியிருப்பு", "வணிகம்"][i] : t.client}
              </cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
function Post({ ta, i }: Lang & { i: number }) {
  const translations = [
    "ஒரு கட்டிடத்தை உருவாக்க நல்ல யோசனையுடன் கவனமான திட்டமிடல், துல்லியமான வடிவமைப்பு மற்றும் முறையான செயல்பாடு அவசியம். கட்டிட வடிவமைப்பு, கட்டமைப்பு, அனுமதி மற்றும் கட்டுமானப் பணிகளை எங்கள் குழு ஒருங்கிணைக்கிறது.",
    "ஒரு கட்டிடம் அதன் சொந்த எடையையும் பயன்பாட்டின்போது ஏற்படும் சுமைகளையும் தாங்கும் விதத்தை கட்டமைப்பு வடிவமைப்பு தீர்மானிக்கிறது. வலிமை, நிலைத்தன்மை, பாதுகாப்பு மற்றும் பொருட்களின் திறமையான பயன்பாடு ஆகியவற்றில் கவனம் செலுத்துகிறோம்.",
    "புதிய கட்டிடம் கட்டும்போது தேவையான வரைபட அனுமதியைப் பெறுவது ஒரு முக்கியமான முதல் படி. விதிமுறைகளுக்கு ஏற்ப வரைபடம் தயாரித்தல், ஆவணங்களைத் தொகுத்தல் மற்றும் சமர்ப்பித்தலில் உதவுகிறோம்.",
  ];
  const service = [5, 2, 0][i];
  return (
    <article className="wrap pad post">
      <a className="eyebrow" href={local(ta, "blog")}>
        {ta ? "கட்டுரைகள்" : "Insights"} / 04.09.2026
      </a>
      <h1>{ta ? articleTA[i] : articleTitles[i]}</h1>
      <img
        className="photo"
        src={"/" + ["commercial", "site", "studio"][i] + ".webp"}
        alt=""
      />
      <p className="lead">
        {ta
          ? translations[i]
          : data.articles[i].text.replaceAll("Nagarjun & Co.", brand)}
      </p>
      <a className="link" href={local(ta, slugs[service])}>
        {name(service, ta)}
        <ArrowUpRight />
      </a>
    </article>
  );
}
function ContactPage({ ta }: Lang) {
  const whatsApp = process.env.WHATSAPP_NUMBER;

  return (
    <div className="wrap pad">
      <div className="contactInfo">
        <a href={call}>
          <Phone />
          {phone}
        </a>
        <a href={"mailto:" + email}>
          <Mail />
          {email}
        </a>
        <div>
          <Clock3 />
          {ta ? "காலை 8 – மாலை 6" : "8:00 am – 6:00 pm"}
        </div>
        <a
          href={
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(data.company.written_address)
          }
          target="_blank"
          rel="noreferrer"
        >
          <MapPin />
          {data.company.written_address}
        </a>
      </div>
      {whatsApp && /^\d{8,15}$/.test(whatsApp) && (
        <a className="link" href={"https://wa.me/" + whatsApp}>
          WhatsApp
          <ArrowUpRight />
        </a>
      )}
      <section id="consultation">
        <Contact ta={ta} enabled={mailReady()} />
      </section>
    </div>
  );
}
function Footer({
  ta,
  book,
  contact,
}: Lang & { book: boolean; contact: boolean }) {
  return (
    <>
      {book && (
        <section className="band">
          <div className="wrap">
            <h2>
              {ta ? (
                "உங்கள் திட்டத்தைப் பற்றி பேசலாம்."
              ) : (
                <>
                  Let’s discuss <em>your project.</em>
                </>
              )}
            </h2>
            <a className="btn" href={contactPath(ta)}>
              {ta ? "ஆலோசனை பெற" : "Book Consultation"}
              <ArrowUpRight />
            </a>
          </div>
        </section>
      )}
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <Logo ta={ta} />
              {!contact && <p>{data.company.written_address}</p>}
            </div>
            <div>
              <div className="micro">{ta ? "சேவைகள்" : "Services"}</div>
              {slugs.map((s, i) => (
                <a href={local(ta, s)} key={s}>
                  {name(i, ta)}
                </a>
              ))}
            </div>
            <div>
              <div className="micro">{ta ? "தொடர்பு" : "Get in touch"}</div>
              {!contact && (
                <>
                  <a href={call}>{phone}</a>
                  <a href={"mailto:" + email}>{email}</a>
                </>
              )}
              <a href={"mailto:" + data.company.header_email}>
                {data.company.header_email}
              </a>
              {!contact && <p>8:00 am – 6:00 pm IST</p>}
            </div>
          </div>
          <div className="footend">
            © 2026 {brand}
            <a href="#top">
              {ta ? "மேலே" : "Back to top"} <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
export default async function Page(props: Props) {
  const { ta, path, s, a, p, title } = await route(props);
  return (
    <div id="top" lang={ta ? "ta" : "en"} className={ta ? "ta" : ""}>
      {p === 0 && <Intro ta={ta} />}
      <Header ta={ta} path={path} />
      <main>
        {p === 0 && (
          <>
            <Hero ta={ta} />
            <Numbers ta={ta} />
            <Services ta={ta} />
            <About ta={ta} />
            <Workflow ta={ta} />
            <ProjectTypes ta={ta} />
            <Feedback ta={ta} />
            <Insights ta={ta} home />
          </>
        )}
        {p > 0 && (
          <div className="title draft">
            <div className="wrap">
              <div className="eyebrow">{brand}</div>
              <h1>
                {p === 5
                  ? ta
                    ? "ஆலோசனை பெற"
                    : "Book a consultation"
                  : p === 3
                    ? ta
                      ? "மாதிரி திட்டங்கள்"
                      : "Project studies"
                    : title}
              </h1>
              {p === 2 && (
                <p className="lead">
                  {ta
                    ? "தேவையான சேவையைத் தேர்வு செய்து, செயல்முறையையும் ஆவணங்களையும் அறியுங்கள்."
                    : "Explore the work involved, the process and the documents to gather for each service."}{" "}
                  <a href="#finder" className="link">
                    {ta ? "சேவையைக் கண்டறிய" : "Find the right service"}
                    <ArrowUpRight />
                  </a>
                </p>
              )}
              {p === 3 && (
                <p className="lead">
                  {ta
                    ? "இவை விளக்கத்திற்கான மாதிரிகள்."
                    : "Illustrative concepts showing how we approach different building types. These images are design studies, not completed client projects."}
                </p>
              )}
            </div>
          </div>
        )}
        {p === 1 && <Firm ta={ta} />}
        {p === 2 && <Directory ta={ta} />}
        {p === 3 && (
          <section className="wrap pad">
            <Projects ta={ta} />
          </section>
        )}
        {p === 4 && <Insights ta={ta} />}
        {p === 5 && <ContactPage ta={ta} />}
        {s >= 0 && <ServicePage ta={ta} i={s} />}
        {a >= 0 && <Post ta={ta} i={a} />}
      </main>
      <Footer ta={ta} contact={p === 5} book={p !== 5 && s < 0} />
    </div>
  );
}
