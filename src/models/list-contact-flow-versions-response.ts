import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowVersionSummarySchema,
  type ContactFlowVersionSummary,
} from "./contact-flow-version-summary.js";

export type ListContactFlowVersionsResponse = {
  /** A list of flow version summaries. */
  contactFlowVersionSummaryList?: ContactFlowVersionSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactFlowVersionsResponseSchema: Schema<ListContactFlowVersionsResponse> =
  s.object<ListContactFlowVersionsResponse>(
    {
      contactFlowVersionSummaryList: s.optional(s.array(s.lazy(() => contactFlowVersionSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        contactFlowVersionSummaryList: "ContactFlowVersionSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
