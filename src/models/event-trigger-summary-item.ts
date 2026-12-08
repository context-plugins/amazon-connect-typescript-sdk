import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventTriggerSummaryItem = {
  /** The unique name of the object type. */
  objectTypeName?: string;
  /** The unique name of the event trigger. */
  eventTriggerName?: string;
  /** The description of the event trigger. */
  description?: string;
  /** The timestamp of when the event trigger was created. */
  createdAt?: Date;
  /** The timestamp of when the event trigger was most recently updated. */
  lastUpdatedAt?: Date;
  /** An array of key-value pairs to apply to this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTriggerSummaryItemSchema: Schema<EventTriggerSummaryItem> =
  s.object<EventTriggerSummaryItem>(
    {
      objectTypeName: s.optional(s.string()),
      eventTriggerName: s.optional(s.string()),
      description: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        objectTypeName: "ObjectTypeName",
        eventTriggerName: "EventTriggerName",
        description: "Description",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
