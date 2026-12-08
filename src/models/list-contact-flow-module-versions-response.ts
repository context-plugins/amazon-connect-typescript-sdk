import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowModuleVersionSummarySchema,
  type ContactFlowModuleVersionSummary,
} from "./contact-flow-module-version-summary.js";

export type ListContactFlowModuleVersionsResponse = {
  /** Information about the flow module versions. */
  contactFlowModuleVersionSummaryList?: ContactFlowModuleVersionSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listContactFlowModuleVersionsResponseSchema: Schema<ListContactFlowModuleVersionsResponse> =
  s.object<ListContactFlowModuleVersionsResponse>(
    {
      contactFlowModuleVersionSummaryList: s.optional(
        s.array(s.lazy(() => contactFlowModuleVersionSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        contactFlowModuleVersionSummaryList: "ContactFlowModuleVersionSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
