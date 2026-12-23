"use client";
import { useState, useEffect } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { email, name, slugs, projectTypes, tamilTypes } from "@/lib/content";
import { Checklist } from "./Explore";
export default function Contact({
  ta,
  enabled,
}: {
  ta: boolean;
  enabled: boolean;
}) {
  const [idx, pick] = useState(-1),
    [ready, prepare] = useState(""),
    [copied, copy] = useState(false);
  const [subject, setSubject] = useState("");
  const [status, set] = useState<"idle" | "sending" | "sent" | "error">("idle");
  useEffect(() => {
    pick(
      slugs.indexOf(new URLSearchParams(location.search).get("service") || ""),
    );
  }, []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form)) as Record<
      string,
      string
    >;
    setSubject(fields.subject.trim());
    const keys = ta
      ? [
          "பெயர்",
          "தொலைபேசி",
          "மின்னஞ்சல்",
          "பொருள்",
          "இடம்",
          "சேவை",
          "சொத்து வகை",
          "பரப்பளவு",
          "விவரங்கள்",
        ]
      : [
          "Name",
          "Phone",
          "Email",
          "Subject",
          "Location",
          "Service",
          "Property type",
          "Area",
          "Project details",
        ];
    const body = [
      "customer",
      "phone",
      "email",
      "subject",
      "location",
      "service",
      "type",
      "area",
      "message",
    ]
      .map((key, i) =>
        fields[key].trim() ? keys[i] + " — " + fields[key].trim() : "",
      )
      .filter(Boolean)
      .join("\n");
    if (enabled) {
      set("sending");
      try {
        const res = await fetch("/api/enquiry/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(fields),
          signal: AbortSignal.timeout(18000),
        });
        if (res.ok) {
          set("sent");
          return;
        }
      } catch {}
      set("error");
    }
    prepare(body);
    copy(false);
  }
  return (
    <div className="consultGrid">
      <div>
        {status === "sent" ? (
          <div role="status" className="result">
            <Check />
            <h3>
              {ta ? "உங்கள் செய்தி அனுப்பப்பட்டது." : "Your enquiry has been sent."}
            </h3>
            <button className="link" onClick={() => set("idle")}>
              {ta ? "புதிய செய்தி" : "New enquiry"}
            </button>
          </div>
        ) : (
          <form
            onSubmit={submit}
            onChange={() => {
              prepare("");
              if (status === "error") set("idle");
            }}
          >
            <h3>{ta ? "திட்ட விவரங்கள்" : "Tell us about your project"}</h3>
            <div className="fields">
              <label>
                {ta ? "பெயர்" : "Full name"} *
                <input
                  autoComplete="name"
                  required
                  name="customer"
                  maxLength={80}
                  pattern=".*\S.*"
                />
              </label>
              <label>
                {ta ? "தொலைபேசி" : "Phone number"} *
                <input
                  type="tel"
                  autoComplete="tel"
                  required
                  name="phone"
                  maxLength={20}
                  pattern="[+]?(?: *[0-9]){7,15} *"
                  title="Use digits, spaces and an optional plus sign"
                />
              </label>
              <label>
                {ta ? "மின்னஞ்சல்" : "Email address"}
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength={120}
                />
              </label>
              <label>
                {ta ? "பொருள்" : "Subject"}
                <input name="subject" maxLength={120} />
              </label>
              <label>
                {ta ? "திட்டம் அமைந்துள்ள இடம்" : "Project location"} *
                <input
                  name="location"
                  required
                  maxLength={120}
                  pattern=".*\S.*"
                />
              </label>
              <label>
                {ta ? "சேவை" : "Service"}
                <select
                  name="service"
                  value={idx < 0 ? "General consultation" : name(idx, ta)}
                  onChange={(e) => pick(e.target.selectedIndex - 1)}
                >
                  <option value="General consultation">
                    {ta ? "பொது ஆலோசனை" : "General consultation"}
                  </option>
                  {slugs.map((s, i) => (
                    <option key={s}>{name(i, ta)}</option>
                  ))}
                </select>
              </label>
              <label>
                {ta ? "சொத்து வகை" : "Property type"}
                <select name="type">
                  <option value="">
                    {ta ? "தேர்வு செய்யவும்" : "Select if known"}
                  </option>
                  {(ta ? tamilTypes : projectTypes).map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                {ta ? "பரப்பளவு" : "Approximate area"}
                <input
                  name="area"
                  maxLength={50}
                  placeholder="e.g. 1,200 sq ft"
                />
              </label>
            </div>
            <label>
              {ta ? "கூடுதல் விவரங்கள்" : "Anything else?"}
              <textarea name="message" maxLength={700} rows={4} />
            </label>
            <input
              className="trap"
              aria-hidden="true"
              tabIndex={-1}
              name="website"
              autoComplete="off"
            />
            <p>
              {enabled
                ? ta
                  ? "உங்கள் விவரங்கள் அலுவலகத்திற்கு அனுப்பப்படும்."
                  : "Your details will be emailed to the office to respond to this enquiry."
                : ta
                  ? "மின்னஞ்சலை முதலில் சரிபார்த்து, உங்கள் மின்னஞ்சல் செயலியில் அனுப்பவும்."
                  : "Review your draft here, then send it from your email app."}
            </p>
            <button disabled={status === "sending"} className="btn">
              {status === "sending"
                ? "…"
                : enabled
                  ? ta
                    ? "அனுப்பவும்"
                    : "Send enquiry"
                  : ta
                    ? "மின்னஞ்சல் தயாரிக்க"
                    : "Prepare enquiry"}
              <ArrowUpRight />
            </button>
            {ready && (
              <div role="status" className="result">
                {status === "error" && (
                  <p>
                    {ta
                      ? "அனுப்ப இயலவில்லை. மின்னஞ்சல் மூலம் அனுப்பவும்."
                      : "Delivery could not be confirmed. You can send the draft by email."}
                  </p>
                )}
                <strong>
                  {ta ? "மின்னஞ்சல் வரைவு" : "Email draft"} · {email}
                </strong>
                <p>{ready}</p>
                <div className="buttons">
                  <a
                    className="btn"
                    href={
                      "mailto:" +
                      email +
                      "?subject=" +
                      encodeURIComponent(subject || "Project consultation") +
                      "&body=" +
                      encodeURIComponent(ready)
                    }
                  >
                    <Mail />
                    {ta ? "மின்னஞ்சலைத் திற" : "Open email app"}
                  </a>
                  <button
                    className="link"
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(ready);
                        copy(true);
                      } catch {
                        window.prompt("Copy", ready);
                      }
                    }}
                  >
                    <Copy />
                    {copied
                      ? ta
                        ? "நகலெடுத்தது"
                        : "Copied"
                      : ta
                        ? "நகலெடு"
                        : "Copy draft"}
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
      {idx >= 0 ? (
        <Checklist ta={ta} index={idx} key={idx} />
      ) : (
        <aside>
          <img className="photo" src="/studio.webp" alt="" />
          <p>
            {ta
              ? "தேவையான ஆவணங்களை அறிய ஒரு சேவையைத் தேர்ந்தெடுக்கவும்."
              : "Choose a service to see what to bring to your consultation."}
          </p>
        </aside>
      )}
    </div>
  );
}
