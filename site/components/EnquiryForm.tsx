"use client";

import { useState } from "react";
import { contact } from "@/lib/content";
import { services } from "@/lib/services";

const TYPES = ["Tower or building", "Bridge or road", "Rail or metro", "Mall", "Airport", "Hospital", "Hotel or villas", "Something else"];
const empty = { project: "", location: "", type: "", tonnes: "", date: "", name: "", company: "", reply: "", notes: "" };
type Field = keyof typeof empty;

export default function EnquiryForm() {
  const [v, setV] = useState(empty);
  const [need, setNeed] = useState<string[]>([]);
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<"" | "email" | "WhatsApp">("");
  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });
  const missing = (["project", "name", "reply"] as Field[]).filter((k) => !v[k].trim());

  const text = [
    ["Project", v.project], ["Location", v.location], ["Type", v.type], ["Approximate tonnage", v.tonnes], ["Drawings needed by", v.date],
    ["Services", need.join(", ")], ["Name", v.name], ["Company", v.company], ["Reply to", v.reply], ["Notes", v.notes],
  ].filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`).join("\n");

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const wa = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "wa";
    if (missing.length) {
      setTried(true);
      e.currentTarget.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus();
      return;
    }
    setSent(wa ? "WhatsApp" : "email");
    const sheet = process.env.NEXT_PUBLIC_QUOTE_SHEET_URL || "https://script.google.com/macros/s/AKfycbyXnwyP0SALmD2VzssABEqeIat72r-ZSJOoXnZ2xcUaRUwybjgT_S4pTe659Rh-gj8A/exec";
    if (sheet) fetch(sheet, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ ...v, services: need.join(", "), via: wa ? "WhatsApp" : "Email" }), keepalive: true }).catch(() => {});
    if (wa) window.open(`${contact.whatsapp.href}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Quote request: ${v.project}`)}&body=${encodeURIComponent(`${text}\n\nPlease attach your structural drawings to this email.\n`)}`;
  };

  const err: Partial<Record<Field, string>> = { project: "Enter a project name, even a working title.", name: "Enter your name.", reply: "Enter an email address or phone number so we can reply." };
  const field = (k: Field, label: string, p: React.InputHTMLAttributes<HTMLInputElement> = {}) => {
    const bad = tried && missing.includes(k);
    return (
      <label className="field">
        <span>{label}</span>
        <input name={k} value={v[k]} onChange={set(k)} aria-invalid={bad || undefined} aria-describedby={bad ? `e-${k}` : undefined} {...p} />
        {bad && <em id={`e-${k}`}>{err[k]}</em>}
      </label>
    );
  };

  return (
    <div className="enquiry">
      <form onSubmit={submit} noValidate>
        <fieldset>
          <legend>The project</legend>
          {field("project", "Project name", { required: true })}
          {field("location", "Location")}
          <label className="field">
            <span>Type of structure</span>
            <select name="type" value={v.type} onChange={set("type")}>
              <option value="">Choose one</option>
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          {field("tonnes", "Approximate tonnage", { placeholder: "A rough figure is fine" })}
          {field("date", "First drawings needed by", { type: "date" })}
        </fieldset>
        <fieldset>
          <legend>What you need</legend>
          <div className="ticks">
            {services.map((s) => (
              <label key={s.slug}>
                <input type="checkbox" checked={need.includes(s.name)} onChange={() => setNeed(need.includes(s.name) ? need.filter((n) => n !== s.name) : [...need, s.name])} />
                <span>{s.name}</span>
              </label>
            ))}
          </div>
          <label className="field wide">
            <span>Anything else we should know</span>
            <textarea name="notes" rows={4} value={v.notes} onChange={set("notes")} />
          </label>
        </fieldset>
        <fieldset>
          <legend>You</legend>
          {field("name", "Your name", { required: true, autoComplete: "name" })}
          {field("company", "Company", { autoComplete: "organization" })}
          {field("reply", "Email or phone", { required: true, autoComplete: "email" })}
        </fieldset>
        <div className="enquiry-go">
          <button className="btn" value="mail">Write the email</button>
          <button className="btn btn-line" value="wa">Send on WhatsApp</button>
          <p className="fine" role="status">
            {sent
              ? `Your ${sent === "email" ? "email app" : "WhatsApp"} should now be open with these details filled in. Attach your drawings there and press send. If nothing opened, write to ${contact.email}.`
              : "This opens your own email app or WhatsApp with the details filled in. Attach your drawings there. We also keep a copy of these details so we can follow up."}
          </p>
        </div>
      </form>
      <aside className="title-block" aria-label="Your enquiry so far">
        <dl>
          <div className="tb-wide tb-main"><dt>Project</dt><dd>{v.project || " "}</dd></div>
          <div><dt>Location</dt><dd>{v.location || " "}</dd></div>
          <div><dt>Type</dt><dd>{v.type || " "}</dd></div>
          <div><dt>Tonnage</dt><dd>{v.tonnes || " "}</dd></div>
          <div><dt>Needed by</dt><dd>{v.date ? new Date(v.date + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : " "}</dd></div>
          <div className="tb-wide"><dt>Scope</dt><dd>{need.join(", ") || " "}</dd></div>
          <div><dt>Requested by</dt><dd>{[v.name, v.company].filter(Boolean).join(", ") || " "}</dd></div>
          <div><dt>Detailed by</dt><dd>CTech Rebar</dd></div>
        </dl>
      </aside>
    </div>
  );
}
