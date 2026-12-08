import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactFlowSummarySchema, type ContactFlowSummary } from "./contact-flow-summary.js";

export type ListContactFlowsResponse = {
  /** Information about the flows. */
  contactFlowSummaryList?: ContactFlowSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactFlowsResponseSchema: Schema<ListContactFlowsResponse> =
  s.object<ListContactFlowsResponse>(
    {
      contactFlowSummaryList: s.optional(s.array(s.lazy(() => contactFlowSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        contactFlowSummaryList: "ContactFlowSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
