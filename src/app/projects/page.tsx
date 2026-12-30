import type { Metadata } from "next";
import { photo } from "@/lib/site";
import { getProjects } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { ProjectGrid } from "@/components/ProjectGrid";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore ongoing, completed and upcoming residential, villa, plotted and commercial projects by Sunvika.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHero
        crumb="Projects"
        eyebrow="Our portfolio"
        title={["Homes & spaces", { accent: "crafted to inspire" }]}
        text="From affordable apartments to limited-edition penthouses, find a Sunvika address that fits your life."
        image={photo("photo-1512917774080-9991f1c4c750", 2400)}
      />
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <ProjectGrid projects={projects} />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
