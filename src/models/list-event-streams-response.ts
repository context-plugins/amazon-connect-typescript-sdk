import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventStreamSummarySchema, type EventStreamSummary } from "./event-stream-summary.js";

export type ListEventStreamsResponse = {
  /** Contains summary information about an EventStream. */
  items?: EventStreamSummary[];
  /** Identifies the next page of results to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventStreamsResponseSchema: Schema<ListEventStreamsResponse> =
  s.object<ListEventStreamsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => eventStreamSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
