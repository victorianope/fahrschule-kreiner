import "server-only"

import { sanityFetch } from "lib/sanity.live";
import { homePageQuery } from "lib/sanity.queries";

export default async function sanityFetchHomepage () {
  const [page] = await Promise.all([
      sanityFetch({ query: homePageQuery }),
    ])
  return page ?? {};
}