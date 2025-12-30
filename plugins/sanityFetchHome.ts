import "server-only"

import { sanityFetch } from "lib/sanity.live";
import { homePageQuery } from "lib/sanity.queries";
import { HomePagePayload } from "types";

export default async function sanityFetchHomepage (): Promise<HomePagePayload> {
  const [page] = await Promise.all([
      sanityFetch({ query: homePageQuery }),
    ])

  return page ? page.data : {};
}