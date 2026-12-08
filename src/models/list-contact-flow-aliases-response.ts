import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactFlowAliasSummarySchema, type ContactFlowAliasSummary } from "./contact-flow-alias-summary.js";

export type ListContactFlowAliasesResponse = {
  /** Information about the flow aliases. */
  contactFlowAliasSummaryList?: ContactFlowAliasSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactFlowAliasesResponseSchema: Schema<ListContactFlowAliasesResponse> =
  s.object<ListContactFlowAliasesResponse>(
    {
      contactFlowAliasSummaryList: s.optional(s.array(s.lazy(() => contactFlowAliasSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        contactFlowAliasSummaryList: "ContactFlowAliasSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
