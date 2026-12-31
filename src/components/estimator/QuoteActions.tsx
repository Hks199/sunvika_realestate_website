"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Info, MessageCircle, Printer } from "lucide-react";
import { useSite } from "@/components/SiteProvider";

const noop = () => () => {};

/**
 * Print / save as PDF, copy the private link, share on WhatsApp. Hidden when printing.
 *
 * Built to work in every browser, including the in-app browsers of WhatsApp, Instagram and Gmail,
 * where the clipboard API may be missing, pop-ups are blocked and print does nothing:
 *  - Copy falls back to a selection copy, and finally shows the link to copy by hand.
 *  - WhatsApp is a real link (not window.open), so no pop-up blocker can stop it.
 *  - Print checks that a print dialog actually opened, and says what to do if it did not.
 */
export function QuoteActions({
  quoteNo,
  total,
  packageName,
  shareUrl,
}: {
  quoteNo: string;
  total: string;
  packageName: string;
  /** The quote's address as the server knows it; replaced by the address in the browser after load. */
  shareUrl: string;
}) {
  const site = useSite();
  const link = useSyncExternalStore(noop, () => window.location.href.split("#")[0], () => shareUrl);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState<null | "copy" | "print">(null);
  const linkBox = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    setNotice(null);
    let ok = false;
    try {
      if (window.isSecureContext && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(link);
        ok = true;
      }
    } catch {
      /* blocked: try the older way below */
    }
    if (!ok) ok = copyBySelection(link);
    if (ok) {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } else {
      // Nothing worked: show the link, selected, so it can be copied by hand.
      setNotice("copy");
      requestAnimationFrame(() => linkBox.current?.select());
    }
  };

  const print = () => {
    setNotice(null);
    let opened = false;
    const mark = () => (opened = true);
    // A print dialog announces itself with beforeprint, or takes focus away from the page.
    window.addEventListener("beforeprint", mark, { once: true });
    window.addEventListener("blur", mark, { once: true });
    try {
      window.print();
    } catch {
      /* not supported here */
    }
    // Desktop browsers block until the dialog closes; phones open theirs a moment later.
    // In-app browsers do nothing at all: tell the customer how to save the quotation instead.
    setTimeout(() => {
      window.removeEventListener("beforeprint", mark);
      window.removeEventListener("blur", mark);
      if (!opened) setNotice("print");
    }, 1500);
  };

  const whatsappText = `My Sunvika construction quotation ${quoteNo}: ${packageName}, ${total}. ${link}`;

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
        <a
          href={`https://wa.me/?text=${encodeURIComponent(whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <button
          type="button"
          onClick={print}
          className="btn-shine inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-accent-dark"
        >
          <Printer className="h-4 w-4" /> Print / Save PDF
        </button>
      </div>

      <div aria-live="polite">
        {notice === "copy" && (
          <div className="mt-4 rounded-2xl bg-white p-4 text-sm text-navy ring-1 ring-navy/10">
            <p className="mb-2 flex items-center gap-2 font-semibold">
              <Info className="h-4 w-4 text-accent" /> This browser blocked copying. Press and hold the link below to copy it.
            </p>
            <input
              ref={linkBox}
              readOnly
              value={link}
              onFocus={(e) => e.currentTarget.select()}
              aria-label="Quotation link"
              className="w-full rounded-xl border border-navy/15 bg-cream px-3 py-2 font-mono text-xs"
            />
          </div>
        )}
        {notice === "print" && (
          <p className="mt-4 flex items-start gap-2 rounded-2xl bg-white p-4 text-sm text-navy ring-1 ring-navy/10">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>
              This browser can’t print. Open this page in Chrome or Safari (menu ⋮ → <b>Open in browser</b>), then tap <b>Print / Save PDF</b> and choose <b>Save as PDF</b>.
            </span>
          </p>
        )}
      </div>
      <p className="sr-only">Questions? Call {site.phone}.</p>
    </div>
  );
}

/** Copies text through a temporary selection, for browsers without the clipboard API. */
function copyBySelection(text: string) {
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
  document.body.appendChild(el);
  el.select();
  el.setSelectionRange(0, text.length); // iOS
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  el.remove();
  return ok;
}
