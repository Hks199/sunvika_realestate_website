"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, MessageCircle, Printer } from "lucide-react";
import { useSite } from "@/components/SiteProvider";

/** Print / save as PDF, copy the private link, share on WhatsApp. Hidden when printing. */
export function QuoteActions({ quoteNo, total, packageName }: { quoteNo: string; total: string; packageName: string }) {
  const site = useSite();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address bar still has the link */
    }
  };
  const share = () => {
    const text = `My Sunvika construction quotation ${quoteNo}: ${packageName}, ${total}. ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="no-print animate-fade-up mb-6">
      <div className="mb-5 flex flex-col gap-1 rounded-3xl bg-emerald-50 px-6 py-4 text-emerald-900 ring-1 ring-emerald-200 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 font-semibold">
          <span className="animate-pop grid h-7 w-7 place-items-center rounded-full bg-emerald-500 text-white">
            <Check className="h-4 w-4" strokeWidth={3} />
          </span>
          Quotation {quoteNo} is saved.
        </p>
        <p className="text-sm text-emerald-800">Our engineer will call you to discuss it. Keep this link to open it again.</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/estimator" className="mr-auto inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-accent">
          <ArrowLeft className="h-4 w-4" /> New estimate
        </Link>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2.5 text-sm font-semibold text-navy transition hover:border-navy"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />} {copied ? "Link copied" : "Copy link"}
        </button>
        <button
          type="button"
          onClick={share}
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-shine inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-accent-dark"
        >
          <Printer className="h-4 w-4" /> Print / Save PDF
        </button>
      </div>
      <p className="sr-only">Questions? Call {site.phone}.</p>
    </div>
  );
}
