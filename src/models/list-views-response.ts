import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { viewSummarySchema, type ViewSummary } from "./view-summary.js";

export type ListViewsResponse = {
  /** A list of view summaries. */
  viewsSummaryList?: ViewSummary[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listViewsResponseSchema: Schema<ListViewsResponse> = s.object<ListViewsResponse>(
  {
    viewsSummaryList: s.optional(s.array(s.lazy(() => viewSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      viewsSummaryList: "ViewsSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
