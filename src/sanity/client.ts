import {createClient, type SanityClient} from "@sanity/client";
import {isSanityConfigured, sanityApiVersion, sanityDataset, sanityProjectId} from "./env";

let client: SanityClient | null | undefined;

export function getSanityClient(): SanityClient | null {
  if (!isSanityConfigured()) return null;
  if (client !== undefined) return client;
  client = createClient({
    projectId: sanityProjectId,
    dataset: sanityDataset,
    apiVersion: sanityApiVersion,
    useCdn: true,
    token: process.env.SANITY_API_READ_TOKEN || undefined,
  });
  return client;
}
