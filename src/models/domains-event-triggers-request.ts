import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTriggerConditionSchema, type EventTriggerCondition } from "./event-trigger-condition.js";
import { eventTriggerLimitsSchema, type EventTriggerLimits } from "./event-trigger-limits.js";

export type DomainsEventTriggersRequest = {
  /** The unique name of the object type. */
  objectTypeName: string;
  /** The description of the event trigger. */
  description?: string;
  /** A list of conditions that determine when an event should trigger the destination. */
  eventTriggerConditions: EventTriggerCondition[];
  /**
   * The destination is triggered only for profiles that meet the criteria of a segment definition.
   */
  segmentFilter?: string;
  eventTriggerLimits?: EventTriggerLimits;
  /** An array of key-value pairs to apply to this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsEventTriggersRequestSchema: Schema<DomainsEventTriggersRequest> =
  s.object<DomainsEventTriggersRequest>(
    {
      objectTypeName: s.string(),
      description: s.optional(s.string()),
      eventTriggerConditions: s.array(s.lazy(() => eventTriggerConditionSchema)),
      segmentFilter: s.optional(s.string()),
      eventTriggerLimits: s.optional(s.lazy(() => eventTriggerLimitsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        objectTypeName: "ObjectTypeName",
        description: "Description",
        eventTriggerConditions: "EventTriggerConditions",
        segmentFilter: "SegmentFilter",
        eventTriggerLimits: "EventTriggerLimits",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
