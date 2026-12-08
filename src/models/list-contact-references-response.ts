import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceSummarySchema, type ReferenceSummary } from "./reference-summary.js";

export type ListContactReferencesResponse = {
  /** Information about the flows. */
  referenceSummaryList?: ReferenceSummary[];
  /**
   * If there are additional results, this is the token for the next set of results. This is always
   * returned as null in the response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactReferencesResponseSchema: Schema<ListContactReferencesResponse> =
  s.object<ListContactReferencesResponse>(
    {
      referenceSummaryList: s.optional(s.array(s.lazy(() => referenceSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        referenceSummaryList: "ReferenceSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
