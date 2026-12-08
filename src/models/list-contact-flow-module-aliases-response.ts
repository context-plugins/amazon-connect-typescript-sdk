import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowModuleAliasSummarySchema,
  type ContactFlowModuleAliasSummary,
} from "./contact-flow-module-alias-summary.js";

export type ListContactFlowModuleAliasesResponse = {
  /** Information about the flow module aliases. */
  contactFlowModuleAliasSummaryList?: ContactFlowModuleAliasSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactFlowModuleAliasesResponseSchema: Schema<ListContactFlowModuleAliasesResponse> =
  s.object<ListContactFlowModuleAliasesResponse>(
    {
      contactFlowModuleAliasSummaryList: s.optional(
        s.array(s.lazy(() => contactFlowModuleAliasSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        contactFlowModuleAliasSummaryList: "ContactFlowModuleAliasSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
