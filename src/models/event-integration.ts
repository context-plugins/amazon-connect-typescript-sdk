import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventFilterSchema, type EventFilter } from "./event-filter.js";

export type EventIntegration = {
  /** The Amazon Resource Name (ARN) of the event integration. */
  eventIntegrationArn?: string;
  /** The name of the event integration. */
  name?: string;
  /** The event integration description. */
  description?: string;
  eventFilter?: EventFilter;
  /** The Amazon EventBridge bus for the event integration. */
  eventBridgeBus?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventIntegrationSchema: Schema<EventIntegration> = s.object<EventIntegration>(
  {
    eventIntegrationArn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    eventFilter: s.optional(s.lazy(() => eventFilterSchema)),
    eventBridgeBus: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      eventIntegrationArn: "EventIntegrationArn",
      name: "Name",
      description: "Description",
      eventFilter: "EventFilter",
      eventBridgeBus: "EventBridgeBus",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
