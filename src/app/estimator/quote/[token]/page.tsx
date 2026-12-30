import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteDocument } from "@/components/estimator/QuoteDocument";

export const metadata: Metadata = {
  title: "Your construction quotation",
  robots: { index: false, follow: false },
};

/** A customer's quotation, by its private link. Rendered fresh on every visit (never cached). */
export default function QuotePage({ params }: { params: Promise<{ token: string }> }) {
  return (
    <div className="print-doc relative min-h-screen bg-cream pb-20 pt-28 md:pt-32">
      {/* Navy band behind the see-through header, so its white links stay readable. */}
      <div aria-hidden className="no-print absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-ink via-navy to-ink-3 md:h-[6.5rem]" />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4">
            <div className="skeleton h-[80vh] rounded-[2rem]" />
          </div>
        }
      >
        <QuoteDocument params={params} />
      </Suspense>
    </div>
  );
}
