import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { viewVersionSummarySchema, type ViewVersionSummary } from "./view-version-summary.js";

export type ListViewVersionsResponse = {
  /** A list of view version summaries. */
  viewVersionSummaryList?: ViewVersionSummary[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listViewVersionsResponseSchema: Schema<ListViewVersionsResponse> =
  s.object<ListViewVersionsResponse>(
    {
      viewVersionSummaryList: s.optional(s.array(s.lazy(() => viewVersionSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        viewVersionSummaryList: "ViewVersionSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
