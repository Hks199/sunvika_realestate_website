"use client";

import { createContext, useContext } from "react";
import type { SiteInfo } from "@/lib/data";
import { site as builtInSite } from "@/lib/site";

interface SiteContextValue {
  site: SiteInfo;
  /** Published projects, for the "interested in" list of the enquiry form. */
  projects: ProjectOption[];
}

export type ProjectOption = { slug: string; name: string; configuration: string };

const SiteContext = createContext<SiteContextValue>({ site: builtInSite, projects: [] });

/** Makes the live company details (managed in the admin panel) available to client components. */
export function SiteProvider({ value, children }: { value: SiteContextValue; children: React.ReactNode }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext).site;
export const useProjectOptions = () => useContext(SiteContext).projects;
