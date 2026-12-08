import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventFilterSchema, type EventFilter } from "./event-filter.js";

export type GetEventIntegrationResponse = {
  /** The name of the event integration. */
  name?: string;
  /** The description of the event integration. */
  description?: string;
  /** The Amazon Resource Name (ARN) for the event integration. */
  eventIntegrationArn?: string;
  /** The EventBridge bus. */
  eventBridgeBus?: string;
  eventFilter?: EventFilter;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEventIntegrationResponseSchema: Schema<GetEventIntegrationResponse> =
  s.object<GetEventIntegrationResponse>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      eventIntegrationArn: s.optional(s.string()),
      eventBridgeBus: s.optional(s.string()),
      eventFilter: s.optional(s.lazy(() => eventFilterSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        description: "Description",
        eventIntegrationArn: "EventIntegrationArn",
        eventBridgeBus: "EventBridgeBus",
        eventFilter: "EventFilter",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
