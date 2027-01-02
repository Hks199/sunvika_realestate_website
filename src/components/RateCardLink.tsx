import { ArrowDownToLine, FileText } from "lucide-react";

/**
 * Rate card download on the estimator page. It opens /rate-card, which always points at
 * the PDF set in the admin panel (Site content → Downloads), so replacing the file never breaks it.
 */
export function RateCardBand({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 lg:px-8">
      <div className="flex flex-col gap-5 rounded-[1.75rem] bg-navy px-6 py-6 text-white shadow-[0_25px_60px_-30px_rgba(0,0,128,0.6)] sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-accent">
            <FileText className="h-6 w-6" />
          </span>
          <span>
            <span className="block font-display text-xl font-bold">Rate Card 2027</span>
            <span className="block text-sm text-white/70">
              All 12 packages, full specifications and the price of every upgrade, in one PDF.
            </span>
          </span>
        </div>
        <RateCardButton label={label} />
      </div>
    </div>
  );
}

export function RateCardButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href="/rate-card"
      target="_blank"
      rel="noopener"
      className={`inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-semibold text-white shadow-lg transition hover:bg-accent-dark ${className}`}
    >
      <ArrowDownToLine className="h-5 w-5" /> {label}
      <span className="rounded-full bg-white/20 px-1.5 py-px text-[0.6rem] font-bold tracking-wider">PDF</span>
    </a>
  );
}
