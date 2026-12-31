"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Lock } from "lucide-react";
import { inr, inrShort, type Choices, type EstimatorPackage } from "@/lib/estimator";
import { Modal } from "./Modal";

type FieldErrors = Partial<Record<"name" | "phone" | "email" | "city" | "message" | "form", string>>;

/**
 * Name and phone, then the quotation is saved by the API (which recalculates the price
 * from the package, area and choices) and the customer lands on their printable copy.
 */
export function QuoteForm({
  open,
  onClose,
  pkg,
  area,
  choices,
  finalRate,
  total,
}: {
  open: boolean;
  onClose: () => void;
  pkg: EstimatorPackage | null;
  area: number;
  choices: Choices;
  finalRate: number;
  total: number;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pkg) return;
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const local: FieldErrors = {};
    if ((data.name ?? "").trim().length < 2) local.name = "Please enter your name";
    if ((data.phone ?? "").replace(/\D/g, "").length < 10) local.phone = "Please enter a 10-digit mobile number";
    if (Object.keys(local).length) return setErrors(local);

    const api = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
    const params = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries(
      ["source", "medium", "campaign", "term", "content"]
        .map((k) => [k, params.get(`utm_${k}`)?.slice(0, 100)])
        .filter(([, v]) => v),
    );
    // Only real upgrades are sent: everything else is option 1 on the server too.
    const upgraded = Object.fromEntries(
      pkg.materials
        .filter((m) => (choices[m.materialId] ?? m.options[0]?.optionNo) !== m.options[0]?.optionNo)
        .map((m) => [m.materialId, choices[m.materialId]!]),
    );

    setBusy(true);
    setErrors({});
    try {
      const res = await fetch(`${api}/api/v1/quotations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: pkg.packageId,
          area,
          choices: upgraded,
          name: data.name,
          phone: data.phone,
          email: data.email,
          city: data.city,
          message: data.message,
          website: data.website,
          consent: { contact: true, whatsapp: data.whatsapp === "on" },
          source: { page: window.location.pathname, referrer: document.referrer.slice(0, 300), utm },
        }),
      });
      const json = (await res.json()) as {
        success: boolean;
        data?: { token: string };
        error?: { message: string; details?: { field: string; message: string }[] };
      };
      if (!res.ok || !json.success || !json.data) {
        const fe: FieldErrors = {};
        for (const d of json.error?.details ?? []) {
          const key = d.field as keyof FieldErrors;
          if (["name", "phone", "email", "city", "message"].includes(key)) fe[key] = `This ${d.field} ${d.message}`;
        }
        if (!Object.keys(fe).length) fe.form = json.error?.message ?? "Something went wrong. Please try again or call us.";
        setErrors(fe);
        setBusy(false);
        return;
      }
      // Close the pop-up before leaving: a modal <dialog> left open keeps the whole
      // document unclickable, even after this page is hidden by the navigation.
      onClose();
      router.push(`/estimator/quote/${json.data.token}`);
    } catch {
      setErrors({ form: "We could not reach our server. Please check your connection or call us." });
      setBusy(false);
    }
  }

  const input =
    "w-full rounded-2xl border border-navy/15 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-stone/60 focus:border-accent focus:ring-4 focus:ring-accent/10 aria-[invalid=true]:border-red-400";

  return (
    <Modal open={open} onClose={onClose} title="Your detailed quotation" subtitle="Itemised, printable and saved for you. It takes 20 seconds.">
      {pkg && (
        <div className="flex items-center justify-between gap-4 border-b border-navy/5 bg-cream px-6 py-4 text-sm md:px-8">
          <span>
            <b className="block text-navy">{pkg.name}</b>
            <span className="text-stone">
              {area.toLocaleString("en-IN", { maximumFractionDigits: 2 })} sq ft × {inr(finalRate)}
            </span>
          </span>
          <span className="font-display text-2xl font-extrabold text-navy">{inrShort(total)}</span>
        </div>
      )}
      <form onSubmit={submit} noValidate className="space-y-4 p-6 md:p-8">
        {/* Honeypot: hidden from people, filled by bots. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <Field label="Your name" error={errors.name} required>
          <input name="name" autoComplete="name" maxLength={100} aria-invalid={Boolean(errors.name)} className={input} placeholder="e.g. Ravi Kumar" />
        </Field>
        <Field label="Mobile number" error={errors.phone} required>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={18} aria-invalid={Boolean(errors.phone)} className={input} placeholder="98765 43210" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email" error={errors.email}>
            <input name="email" type="email" autoComplete="email" maxLength={120} aria-invalid={Boolean(errors.email)} className={input} placeholder="optional" />
          </Field>
          <Field label="City / site location" error={errors.city}>
            <input name="city" autoComplete="address-level2" maxLength={80} className={input} placeholder="e.g. Raipur" />
          </Field>
        </div>
        <Field label="Anything we should know?" error={errors.message}>
          <textarea name="message" rows={2} maxLength={1000} className={input} placeholder="Plot size, floors, when you plan to start…" />
        </Field>
        <label className="flex items-center gap-3 text-sm text-stone">
          <input type="checkbox" name="whatsapp" defaultChecked className="h-4 w-4 accent-[var(--color-accent)]" />
          Send me updates on WhatsApp
        </label>

        {errors.form && (
          <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {errors.form}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="btn-shine group flex w-full items-center justify-center gap-3 rounded-full bg-accent px-6 py-4 font-semibold text-white shadow-[0_18px_40px_-15px_rgba(252,106,0,0.9)] transition hover:bg-accent-dark disabled:opacity-70"
        >
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
          {busy ? "Preparing your quotation…" : "Show my quotation"}
          {!busy && <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />}
        </button>
        <p className="flex items-center justify-center gap-2 text-xs text-stone">
          <Lock className="h-3.5 w-3.5" /> Used only by Sunvika to discuss this quotation with you.
        </p>
      </form>
    </Modal>
  );
}

function Field({ label, error, required, children }: { label: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-navy">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      {children}
      {error && <span className="animate-rise mt-1.5 block text-sm font-medium text-red-600">{error}</span>}
    </label>
  );
}
