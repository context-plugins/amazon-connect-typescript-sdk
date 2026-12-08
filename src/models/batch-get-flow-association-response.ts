import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowAssociationSummarySchema, type FlowAssociationSummary } from "./flow-association-summary.js";

export type BatchGetFlowAssociationResponse = {
  /** Information about flow associations. */
  flowAssociationSummaryList?: FlowAssociationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetFlowAssociationResponseSchema: Schema<BatchGetFlowAssociationResponse> =
  s.object<BatchGetFlowAssociationResponse>(
    {
      flowAssociationSummaryList: s.optional(s.array(s.lazy(() => flowAssociationSummarySchema))),
      _keysMap: {
        flowAssociationSummaryList: "FlowAssociationSummaryList",
      },
    },
    { additionalProperties: s.json() },
  );
