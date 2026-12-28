"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { projects } from "@/lib/projects";

type Status = "idle" | "sending" | "sent" | "error";

const inputCls =
  "w-full rounded-xl border border-ink/10 bg-white px-4 py-3.5 text-ink outline-none transition placeholder:text-ink/35 focus:border-accent focus:ring-4 focus:ring-accent/15";

export function ContactForm({ compact = false, defaultInterest = "" }: { compact?: boolean; defaultInterest?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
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
              I&apos;m interested inâ€¦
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
            <Loader2 className="h-5 w-5 animate-spin" /> Sendingâ€¦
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
