import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSummarySchema, type InstanceSummary } from "./instance-summary.js";

export type ListInstancesResponse = {
  /** Information about the instances. */
  instanceSummaryList?: InstanceSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstancesResponseSchema: Schema<ListInstancesResponse> = s.object<ListInstancesResponse>(
  {
    instanceSummaryList: s.optional(s.array(s.lazy(() => instanceSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      instanceSummaryList: "InstanceSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
