import { createClient } from "next-sanity";
import { apiVersion, basePath, dataset, projectId } from "./sanity.api";

export const client = createClient({
  projectId,
  dataset,
  useCdn: true,
  apiVersion,
  stega: {studioUrl: basePath},
})