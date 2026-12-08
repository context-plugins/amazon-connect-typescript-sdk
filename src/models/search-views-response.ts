import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { viewSchema, type View } from "./view.js";

export type SearchViewsResponse = {
  /** A list of views that match the search criteria. */
  views?: View[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The approximate total number of views that match the search criteria. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchViewsResponseSchema: Schema<SearchViewsResponse> = s.object<SearchViewsResponse>(
  {
    views: s.optional(s.array(s.lazy(() => viewSchema))),
    nextToken: s.optional(s.string()),
    approximateTotalCount: s.optional(s.int()),
    _keysMap: {
      views: "Views",
      nextToken: "NextToken",
      approximateTotalCount: "ApproximateTotalCount",
    },
  },
  { additionalProperties: s.json() },
);
