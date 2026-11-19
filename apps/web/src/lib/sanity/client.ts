import "server-only";
import { createClient, type QueryParams } from "@sanity/client";
import { features, sanityEnv } from "@/lib/env";

const readClient = features.sanity
  ? createClient({
      projectId: sanityEnv.projectId,
      dataset: sanityEnv.dataset,
      apiVersion: sanityEnv.apiVersion,
      useCdn: true,
      token: process.env.SANITY_API_READ_TOKEN || undefined,
      perspective: "published",
    })
  : null;

/** Write client — used only by server routes (Instagram sync). Never sent to the browser. */
export const writeClient =
  features.sanity && process.env.SANITY_API_WRITE_TOKEN
    ? createClient({
        projectId: sanityEnv.projectId,
        dataset: sanityEnv.dataset,
        apiVersion: sanityEnv.apiVersion,
        useCdn: false,
        token: process.env.SANITY_API_WRITE_TOKEN,
      })
    : null;

/**
 * Cached Sanity query. Results are tagged by document type so the
 * /api/v1/revalidate webhook can refresh exactly what changed, within seconds.
 */
export async function sanityFetch<T>(query: string, params: QueryParams = {}, tags: string[] = []): Promise<T> {
  if (!readClient) throw new Error("Sanity is not configured");
  return readClient.fetch<T>(query, params, {
    next: { revalidate: 3600, tags },
  });
}

/** Read published reels directly so a newly tagged reel appears on the next visit. */
export async function sanityFreshFetch<T>(query: string): Promise<T> {
  if (!readClient) throw new Error("Sanity is not configured");
  return readClient.withConfig({ useCdn: false }).fetch<T>(query, {}, { cache: "no-store" });
}
