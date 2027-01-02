import type { Metadata } from "next";
import { Suspense } from "react";
import { Building2, Calculator, Layers, Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Counter } from "@/components/Counter";
import { Estimator } from "@/components/estimator/Estimator";
import { RateCardBand, RateCardButton } from "@/components/RateCardLink";
import { getEstimator, getSite } from "@/lib/data";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Construction Cost Estimator: Grey, Finish & Villa Packages",
  description:
    "Estimate your construction cost in Raipur in a minute. Choose a Sunvika package, enter your built-up area, upgrade materials brand by brand and get an itemised quotation.",
};

export default async function EstimatorPage() {
  const [data, { site }] = await Promise.all([getEstimator(), getSite()]);
  const options = data?.packages.reduce((s, p) => s + p.optionCount, 0) ?? 0;

  return (
    <>
      <PageHero
        crumb="Cost estimator"
        eyebrow="Construction cost estimator"
        title={["Know your build cost,", { accent: "material by material." }]}
        text="Pick a package, enter your built-up area and choose the brands you want. The estimate updates as you go, and you can take away an itemised quotation."
        image={photo("photo-1541888946425-d81bb19240f5")}
      />

      {data ? (
        <>
          <div className="border-b border-navy/5 bg-white">
            <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 lg:px-8">
              {[
                { icon: Layers, value: data.packages.length, label: "Packages" },
                { icon: Calculator, value: options, label: "Material options" },
                { icon: Building2, value: data.categories.length, label: "Construction types" },
                { icon: ShieldCheck, value: data.quoteValidityDays, label: "Days quote validity" },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className="animate-fade-up flex items-center gap-3 border-navy/5 py-5 md:justify-center md:border-l md:first:border-l-0"
                  style={{ "--d": `${700 + i * 100}ms` } as React.CSSProperties}
                >
                  <s.icon className="h-5 w-5 shrink-0 text-accent" />
                  <span>
                    <span className="block font-display text-2xl font-bold text-navy">
                      <Counter value={s.value} />
                    </span>
                    <span className="text-xs uppercase tracking-[0.15em] text-stone">{s.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          {site.rateCard.url && <RateCardBand label={site.rateCard.label} />}
          <Suspense fallback={<div className="mx-auto h-[60vh] max-w-7xl px-5 py-10 lg:px-8"><div className="skeleton h-full rounded-[2rem]" /></div>}>
            <Estimator data={data} />
          </Suspense>
        </>
      ) : (
        <section className="mx-auto max-w-3xl px-5 py-24 text-center">
          <Calculator className="mx-auto h-12 w-12 text-accent" />
          <h2 className="mt-5 font-display text-3xl font-bold text-navy">The estimator is being updated</h2>
          <p className="mt-3 text-stone">Our rates are being refreshed. Call us and an engineer will give you an estimate over the phone.</p>
          <a
            href={site.phoneHref}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-accent-dark"
          >
            <Phone className="h-5 w-5" /> {site.phone}
          </a>
          {site.rateCard.url && (
            <div className="mt-6">
              <RateCardButton label={site.rateCard.label} />
            </div>
          )}
        </section>
      )}
    </>
  );
}
