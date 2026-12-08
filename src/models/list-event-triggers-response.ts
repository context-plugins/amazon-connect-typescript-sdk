import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTriggerSummaryItemSchema, type EventTriggerSummaryItem } from "./event-trigger-summary-item.js";

export type ListEventTriggersResponse = {
  /** The list of Event Triggers. */
  items?: EventTriggerSummaryItem[];
  /** The pagination token from the previous call to ListEventTriggers. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventTriggersResponseSchema: Schema<ListEventTriggersResponse> =
  s.object<ListEventTriggersResponse>(
    {
      items: s.optional(s.array(s.lazy(() => eventTriggerSummaryItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
