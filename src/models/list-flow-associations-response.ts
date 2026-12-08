import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowAssociationSummarySchema, type FlowAssociationSummary } from "./flow-association-summary.js";

export type ListFlowAssociationsResponse = {
  /** Summary of flow associations. */
  flowAssociationSummaryList?: FlowAssociationSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFlowAssociationsResponseSchema: Schema<ListFlowAssociationsResponse> =
  s.object<ListFlowAssociationsResponse>(
    {
      flowAssociationSummaryList: s.optional(s.array(s.lazy(() => flowAssociationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        flowAssociationSummaryList: "FlowAssociationSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
