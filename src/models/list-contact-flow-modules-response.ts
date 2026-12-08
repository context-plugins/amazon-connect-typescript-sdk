import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowModuleSummarySchema,
  type ContactFlowModuleSummary,
} from "./contact-flow-module-summary.js";

export type ListContactFlowModulesResponse = {
  /** Information about the flow module. */
  contactFlowModulesSummaryList?: ContactFlowModuleSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactFlowModulesResponseSchema: Schema<ListContactFlowModulesResponse> =
  s.object<ListContactFlowModulesResponse>(
    {
      contactFlowModulesSummaryList: s.optional(s.array(s.lazy(() => contactFlowModuleSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        contactFlowModulesSummaryList: "ContactFlowModulesSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
