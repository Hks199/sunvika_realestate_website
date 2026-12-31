import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSite } from "@/lib/data";
import { photo } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { Whatsapp } from "@/components/Icon";
import { SocialCards } from "@/components/SocialLinks";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSite();
  return {
    title: "Contact Us",
    description: `Book a free site visit or talk to a property advisor at ${site.fullName}.`,
  };
}

const contactCards = (site: Awaited<ReturnType<typeof getSite>>["site"]) => [
  { icon: Phone, title: "Call us", value: site.phone, href: site.phoneHref },
  { icon: Mail, title: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, title: "Visit our office", value: site.address },
  { icon: Clock, title: "Working hours", value: site.hours },
];

export default async function ContactPage() {
  const { site } = await getSite();
  const cards = contactCards(site).filter((c) => c.value);
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Get in touch"
        title={["Let's build something", { accent: "beautiful" }]}
        text="Whether you're buying your first home or planning a commercial project, we're here to help."
        image={photo("photo-1600566753190-17f0baa2a6c3", 2400)}
      />

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.3fr] lg:px-8">
          <div className="space-y-4">
            {cards.map(({ icon: I, title, value, href }, i) => {
              const body = (
                <>
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent-dark transition group-hover:bg-accent group-hover:text-white">
                    <I className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-stone">{title}</span>
                    <span className="mt-1 block font-semibold">{value}</span>
                  </span>
                </>
              );
              return (
                <Reveal key={title} delay={i * 80}>
                  {href ? (
                    <a href={href} className="group flex items-center gap-5 rounded-3xl bg-white p-6 transition hover:shadow-lg">
                      {body}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-5 rounded-3xl bg-white p-6">{body}</div>
                  )}
                </Reveal>
              );
            })}
            <Reveal delay={350}>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-3xl bg-[#25D366] p-6 font-semibold text-white transition hover:brightness-95"
              >
                <Whatsapp className="h-6 w-6" /> Chat on WhatsApp
              </a>
            </Reveal>
            <Reveal delay={420}>
              <SocialCards socials={site.socials} />
            </Reveal>
          </div>

          <Reveal delay={100} className="rounded-[2rem] bg-sand/70 p-8 md:p-12">
            <span className="eyebrow">Enquiry form</span>
            <h2 className="mt-4 font-display text-4xl">Request a call back</h2>
            <p className="mt-3 text-stone">Share a few details and our advisor will reach out within one working day.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-sand">
          <iframe
            title="Office location map"
            src={site.mapEmbed}
            className="h-[28rem] w-full grayscale-[60%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
