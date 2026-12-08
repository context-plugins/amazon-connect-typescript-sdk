import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queueSchema, type Queue } from "./queue.js";

export type SearchQueuesResponse = {
  /** Information about the queues. */
  queues?: Queue[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of queues which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchQueuesResponseSchema: Schema<SearchQueuesResponse> = s.object<SearchQueuesResponse>(
  {
    queues: s.optional(s.array(s.lazy(() => queueSchema))),
    nextToken: s.optional(s.string()),
    approximateTotalCount: s.optional(s.int()),
    _keysMap: {
      queues: "Queues",
      nextToken: "NextToken",
      approximateTotalCount: "ApproximateTotalCount",
    },
  },
  { additionalProperties: s.json() },
);
