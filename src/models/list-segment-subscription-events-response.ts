import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscriptionEventItemSchema, type SubscriptionEventItem } from "./subscription-event-item.js";

export type ListSegmentSubscriptionEventsResponse = {
  /** A list of segment membership events. */
  events?: SubscriptionEventItem[];
  /** The pagination token to use to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSegmentSubscriptionEventsResponseSchema: Schema<ListSegmentSubscriptionEventsResponse> =
  s.object<ListSegmentSubscriptionEventsResponse>(
    {
      events: s.optional(s.array(s.lazy(() => subscriptionEventItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        events: "Events",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
