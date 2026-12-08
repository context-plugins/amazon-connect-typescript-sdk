import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uploadJobItemSchema, type UploadJobItem } from "./upload-job-item.js";

export type ListUploadJobsResponse = {
  /** The pagination token to use to retrieve the next page of results. */
  nextToken?: string;
  /** The list of upload jobs for the specified domain. */
  items?: UploadJobItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUploadJobsResponseSchema: Schema<ListUploadJobsResponse> = s.object<ListUploadJobsResponse>(
  {
    nextToken: s.optional(s.string()),
    items: s.optional(s.array(s.lazy(() => uploadJobItemSchema))),
    _keysMap: {
      nextToken: "NextToken",
      items: "Items",
    },
  },
  { additionalProperties: s.json() },
);
