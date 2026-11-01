import "server-only";
import { cache } from "react";
import { DEFAULT_SETTINGS, type SiteSettings } from "@ragni/shared";
import { features } from "@/lib/env";
import { sanityFetch } from "@/lib/sanity/client";
import { settingsQuery } from "@/lib/sanity/queries";

/** Business details: the Sanity "Site settings" document overrides the defaults field by field. */
export const getSettings = cache(async (): Promise<SiteSettings> => {
  if (!features.sanity) return DEFAULT_SETTINGS;
  const remote = await sanityFetch<Partial<SiteSettings> | null>(settingsQuery, {}, ["siteSettings"]);
  const merged: SiteSettings = { ...DEFAULT_SETTINGS };
  for (const [key, value] of Object.entries(remote ?? {})) {
    if (value !== null && value !== undefined && value !== "") {
      (merged as unknown as Record<string, unknown>)[key] = value;
    }
  }
  return merged;
});
