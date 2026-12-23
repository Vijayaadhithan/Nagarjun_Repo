export const brand = "Nakarjun & Co.";
export const phone = "+91 99401 17579";
export const call = "tel:+919940117579";
export const email = "md@nakarjun.com";
export const slugs = [
  "building-plan-approval",
  "architectural-design",
  "structural-design",
  "layout-land-approval",
  "property-valuation",
  "civil-construction",
];
export const titles = [
  "Building Plan Approval",
  "Architectural Design",
  "Structural Design",
  "Layout & Land Approval",
  "Property Valuation",
  "Civil Construction",
];
export const tamilTitles = [
  "கட்டிட வரைபட அனுமதி",
  "கட்டிட வடிவமைப்பு",
  "கட்டமைப்பு வடிவமைப்பு",
  "மனைப்பிரிவு மற்றும் நில அனுமதி",
  "சொத்து மதிப்பீடு",
  "கட்டுமானப் பணிகள்",
];
export const name = (i: number, ta = false) => (ta ? tamilTitles : titles)[i];
export const nav = [
  "",
  "about-us",
  "services",
  "projects",
  "blog",
  "contact-us",
];
export const labels = (ta: boolean) =>
  ta
    ? ["முகப்பு", "எங்களைப் பற்றி", "சேவைகள்", "திட்டங்கள்", "கட்டுரைகள்", "தொடர்பு"]
    : ["Home", "About Us", "Services", "Projects", "Insights", "Contact"];
export const local = (ta: boolean, path = "") =>
  (ta ? "/ta" : "") + "/" + (path ? path + "/" : "");
export const briefs = [
  "Review site details, prepare drawings and organise documents for submission to the relevant authority.",
  "Plan rooms, circulation and light with floor plans, elevations and working drawings.",
  "Coordinate foundations, columns, beams and slabs with the architectural plans.",
  "Assess site boundaries, road access and layout plans for land development and DTCP or LPA approvals.",
  "Inspect land and buildings and prepare a valuation report for the intended purpose.",
  "Coordinate drawings, materials and site work from the foundation to the finishing touches.",
];
export const tamilBriefs = [
  "நில விவரங்களை ஆய்வு செய்து, வரைபடங்கள் மற்றும் ஆவணங்களைத் தயாரித்து, உரிய அதிகாரியிடம் விண்ணப்பிக்க உதவுகிறோம்.",
  "அறை அமைப்பு, வெளிச்சம், காற்றோட்டம் ஆகியவற்றைக் கருத்தில் கொண்டு தள வரைபடம் மற்றும் முகப்புத் தோற்றத்தை வடிவமைக்கிறோம்.",
  "கட்டிட வரைபடத்திற்கு ஏற்ப அடித்தளம், தூண்கள், உத்திரங்கள் மற்றும் தளங்களை வடிவமைக்கிறோம்.",
  "மனை எல்லைகள், சாலை வசதி, மனைப்பிரிவு வரைபடம் மற்றும் DTCP அல்லது LPA அனுமதிக்கான பணிகளில் உதவுகிறோம்.",
  "நிலம் மற்றும் கட்டிடத்தை நேரில் ஆய்வு செய்து தேவைக்கேற்ற மதிப்பீட்டு அறிக்கை தயாரிக்கிறோம்.",
  "அடித்தளம் முதல் இறுதிக் கட்டப் பணிகள் வரை, வரைபடங்கள், கட்டுமானப் பொருட்கள் மற்றும் களப்பணிகளை ஒருங்கிணைக்கிறோம்.",
];
export const brief = (i: number, ta = false) => (ta ? tamilBriefs : briefs)[i];
export const docs = [
  [
    "Site location and plot dimensions",
    "Available title and survey documents",
    "Proposed building use and floor count",
    "Previous plans or revision notices, if any",
  ],
  [
    "Site survey or plot dimensions",
    "Room requirements and reference images",
    "Preferred budget and timeline",
  ],
  [
    "Latest architectural plans",
    "Soil report, if available",
    "Intended use and number of storeys",
  ],
  [
    "Survey numbers and boundary sketch",
    "Land records and access road details",
    "Proposed subdivision or layout plan",
    "Prior correspondence with planning authorities",
  ],
  [
    "Purpose of the report",
    "Ownership and survey records",
    "Building plans and property details",
    "Any format requested by the lender",
  ],
  [
    "Site address and access details",
    "Available approvals and drawings",
    "Scope, budget and desired schedule",
  ],
];
export const tamilDocs = [
  [
    "முகவரி மற்றும் மனை அளவுகள்",
    "பத்திரம் மற்றும் நில அளவை ஆவணங்கள்",
    "கட்டிட பயன்பாடு மற்றும் தளங்கள்",
    "முந்தைய வரைபடங்கள் இருந்தால் அவை",
  ],
  ["மனையின் அளவுகள்", "அறை தேவைகள் மற்றும் மாதிரி படங்கள்", "செலவு மற்றும் கால வரம்பு"],
  [
    "கட்டிட வரைபடங்கள்",
    "இருந்தால் மண் பரிசோதனை அறிக்கை",
    "தளங்களின் எண்ணிக்கை மற்றும் பயன்பாடு",
  ],
  [
    "சர்வே எண், எல்லை வரைபடம்",
    "நில ஆவணங்கள் மற்றும் சாலை விவரங்கள்",
    "மனைப்பிரிவு வரைபடம்",
    "முந்தைய அனுமதி விவரங்கள்",
  ],
  [
    "மதிப்பீட்டின் நோக்கம்",
    "நில ஆவணங்கள்",
    "கட்டிட வரைபடங்கள்",
    "வங்கியின் படிவம் இருந்தால் அது",
  ],
  [
    "இடத்தின் முகவரி",
    "அனுமதி மற்றும் வரைபடங்கள்",
    "பணி விவரங்கள், செலவு மற்றும் கால வரம்பு",
  ],
];
export const stages = [
  "Site",
  "Plan",
  "Foundation",
  "Frame",
  "Architecture",
  "Finished",
];
export const tamilStages = [
  "நிலம்",
  "வரைபடம்",
  "அடித்தளம்",
  "கட்டமைப்பு",
  "வடிவம்",
  "கட்டிடம்",
];
export const projectTypes = [
  "Residential",
  "Commercial",
  "Industrial",
  "Institutional",
  "Land development",
];
export const tamilTypes = [
  "குடியிருப்பு",
  "வணிகம்",
  "தொழிற்சாலை",
  "நிறுவனம்",
  "நில மேம்பாடு",
];
export const articleTitles = [
  "From Architectural Design to Construction",
  "Why Structural Design Matters in Every Building",
  "Building Plan Approval: What You Need to Know",
];
export const articleTA = [
  "வடிவமைப்பிலிருந்து கட்டுமானம் வரை",
  "கட்டமைப்பு வடிவமைப்பின் முக்கியத்துவம்",
  "கட்டிட அனுமதி பெறுவதற்கான வழிகாட்டி",
];
export const articlePaths = [
  "from-architectural-design-to-construction",
  "why-structural-design-matters-in-every-building",
  "building-plan-approval-what-you-need-to-know",
].map((s) => "2026/09/04/" + s);
export const contactPath = (ta: boolean, i = -1) =>
  local(ta, "contact-us") +
  (i >= 0 ? "?service=" + slugs[i] : "") +
  "#consultation";
