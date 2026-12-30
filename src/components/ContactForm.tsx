"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useProjectOptions } from "./SiteProvider";

type Status = "idle" | "sending" | "sent" | "error";

const inputCls =
  "w-full rounded-xl border border-ink/10 bg-white px-4 py-3.5 text-ink outline-none transition placeholder:text-ink/35 focus:border-accent focus:ring-4 focus:ring-accent/15";

export function ContactForm({ compact = false, defaultInterest = "" }: { compact?: boolean; defaultInterest?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const projects = useProjectOptions();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, unknown> = Object.fromEntries(new FormData(form));
    // Picking a project links the lead to it in the CRM.
    const project = projects.find((p) => p.name === data.interest);
    setStatus("sending");
    setError("");
    try {
      // With NEXT_PUBLIC_API_URL set, leads go straight to the Sunvika backend (CRM);
      // otherwise to the built-in /api/contact route.
      const api = process.env.NEXT_PUBLIC_API_URL;
      const params = new URLSearchParams(window.location.search);
      const utm = Object.fromEntries(
        ["source", "medium", "campaign", "term", "content"]
          .map((k) => [k, params.get(`utm_${k}`)?.slice(0, 100)])
          .filter(([, v]) => v),
      );
      const res = await fetch(api ? `${api}/api/v1/leads/enquiry` : "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          api
            ? {
                ...data,
                ...(project ? { projectSlug: project.slug } : {}),
                source: { page: window.location.pathname, referrer: document.referrer.slice(0, 300), utm },
              }
            : data,
        ),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        success?: boolean;
        error?: string | { message: string; details?: { field: string; message: string }[] };
      };
      if (!res.ok || !(json.ok ?? json.success)) {
        const e = json.error;
        const detail = typeof e === "object" ? e.details?.[0] : undefined;
        const message = typeof e === "string" ? e : detail ? `Please check your ${detail.field}: it ${detail.message}.` : e?.message;
        throw new Error(message ?? "Something went wrong.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center shadow-xl">
        <CheckCircle2 className="h-14 w-14 text-emerald-500" strokeWidth={1.5} />
        <h3 className="mt-5 font-display text-3xl">Thank you!</h3>
        <p className="mt-3 max-w-sm text-stone">
          Our advisor will call you within one working day.
        </p>
        <button onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-accent-dark underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="block">
          <span className="sr-only">Full name</span>
          <input name="name" required minLength={2} placeholder="Full name *" className={inputCls} />
        </label>
        <label className="block">
          <span className="sr-only">Phone</span>
          <input
            name="phone"
            type="tel"
            required
            pattern="[0-9+\-\s]{10,15}"
            placeholder="Phone number *"
            className={inputCls}
          />
        </label>
      </div>
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <label className="block">
          <span className="sr-only">Email</span>
          <input name="email" type="email" placeholder="Email address" className={inputCls} />
        </label>
        <label className="block">
          <span className="sr-only">Interested in</span>
          <select name="interest" defaultValue={defaultInterest} className={inputCls}>
            <option value="" disabled>
              I&apos;m interested in…
            </option>
            {projects.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name} ({p.configuration})
              </option>
            ))}
            <option value="Construction on my plot">Construction on my plot</option>
            <option value="Interior / Renovation">Interior / Renovation</option>
            <option value="Solar: Residential rooftop">Solar: Residential rooftop</option>
            <option value="Solar: Commercial / Industrial">Solar: Commercial / Industrial</option>
            <option value="Other">Something else</option>
          </select>
        </label>
      </div>
      {!compact && (
        <label className="block">
          <span className="sr-only">Message</span>
          <textarea name="message" rows={4} placeholder="Tell us about your requirement" className={inputCls} />
        </label>
      )}

      {status === "error" && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 font-semibold text-white transition hover:bg-accent hover:text-white disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Request a Call Back <Send className="h-4 w-4 transition group-hover:translate-x-1" />
          </>
        )}
      </button>
      <p className="text-center text-xs text-stone">We respect your privacy. No spam, ever.</p>
    </form>
  );
}
