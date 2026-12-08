import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventFilterSchema, type EventFilter } from "./event-filter.js";

export type EventIntegrationsRequest = {
  /** The name of the event integration. */
  name: string;
  /** The description of the event integration. */
  description?: string;
  eventFilter: EventFilter;
  /** The EventBridge bus. */
  eventBridgeBus: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventIntegrationsRequestSchema: Schema<EventIntegrationsRequest> =
  s.object<EventIntegrationsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      eventFilter: eventFilterSchema,
      eventBridgeBus: s.string(),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        description: "Description",
        eventFilter: "EventFilter",
        eventBridgeBus: "EventBridgeBus",
        clientToken: "ClientToken",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
