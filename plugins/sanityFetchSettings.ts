import "server-only"

import { sanityFetch } from "lib/sanity.live";
import { settingsQuery } from "lib/sanity.queries";

export default async function sanityFetchSettings () {
  const [settings] = await Promise.all([
      sanityFetch({ query: settingsQuery }),
    ])
  return settings ?? {};
}