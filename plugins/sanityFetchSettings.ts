import "server-only"

import { sanityFetch } from "lib/sanity.live";
import { settingsQuery } from "lib/sanity.queries";
import { SettingsPayload } from "types";

export default async function sanityFetchSettings (): Promise<SettingsPayload> {
  const [settings] = await Promise.all([
      sanityFetch({ query: settingsQuery }),
    ])
  return settings ? settings.data : {};
}