import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queueSummarySchema, type QueueSummary } from "./queue-summary.js";

export type ListQueuesResponse = {
  /** Information about the queues. */
  queueSummaryList?: QueueSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQueuesResponseSchema: Schema<ListQueuesResponse> = s.object<ListQueuesResponse>(
  {
    queueSummaryList: s.optional(s.array(s.lazy(() => queueSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      queueSummaryList: "QueueSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
