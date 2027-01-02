import { FileDown } from "lucide-react";

/**
 * Floating "Download brochure" button on every page, stacked above the WhatsApp button.
 * It opens /brochure, which always points at the PDF set in the admin panel.
 */
export function BrochureButton({ label }: { label: string }) {
  return (
    <a
      href="/brochure"
      target="_blank"
      rel="noopener"
      aria-label={`Download the Sunvika ${label.toLowerCase()} (PDF)`}
      className="float-brochure group fixed bottom-24 right-7 z-40 grid h-12 w-12 place-items-center rounded-full bg-accent text-white shadow-[0_15px_35px_-10px_rgba(252,106,0,0.75)] ring-4 ring-white/70 transition hover:scale-110 hover:bg-accent-dark md:right-6 md:h-14 md:w-14"
    >
      <FileDown className="h-5 w-5 md:h-6 md:w-6" strokeWidth={2.2} />
      <span className="absolute -top-1.5 -right-1.5 rounded-full bg-navy px-1.5 py-px text-[0.55rem] font-bold tracking-wider text-white shadow">
        PDF
      </span>
      {/* Label that slides out on hover (desktop) */}
      <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white opacity-0 shadow-lg transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
        Download {label.toLowerCase()}
      </span>
    </a>
  );
}
