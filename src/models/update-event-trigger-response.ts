import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTriggerConditionSchema, type EventTriggerCondition } from "./event-trigger-condition.js";
import { eventTriggerLimitsSchema, type EventTriggerLimits } from "./event-trigger-limits.js";

export type UpdateEventTriggerResponse = {
  /** The unique name of the event trigger. */
  eventTriggerName?: string;
  /** The unique name of the object type. */
  objectTypeName?: string;
  /** The description of the event trigger. */
  description?: string;
  /** A list of conditions that determine when an event should trigger the destination. */
  eventTriggerConditions?: EventTriggerCondition[];
  /**
   * The destination is triggered only for profiles that meet the criteria of a segment definition.
   */
  segmentFilter?: string;
  eventTriggerLimits?: EventTriggerLimits;
  /** The timestamp of when the event trigger was created. */
  createdAt?: Date;
  /** The timestamp of when the event trigger was most recently updated. */
  lastUpdatedAt?: Date;
  /** An array of key-value pairs to apply to this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEventTriggerResponseSchema: Schema<UpdateEventTriggerResponse> =
  s.object<UpdateEventTriggerResponse>(
    {
      eventTriggerName: s.optional(s.string()),
      objectTypeName: s.optional(s.string()),
      description: s.optional(s.string()),
      eventTriggerConditions: s.optional(s.array(s.lazy(() => eventTriggerConditionSchema))),
      segmentFilter: s.optional(s.string()),
      eventTriggerLimits: s.optional(s.lazy(() => eventTriggerLimitsSchema)),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        eventTriggerName: "EventTriggerName",
        objectTypeName: "ObjectTypeName",
        description: "Description",
        eventTriggerConditions: "EventTriggerConditions",
        segmentFilter: "SegmentFilter",
        eventTriggerLimits: "EventTriggerLimits",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
