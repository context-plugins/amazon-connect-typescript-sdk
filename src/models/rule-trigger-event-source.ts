import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSourceNameSchema, type EventSourceName } from "./event-source-name.js";

export type RuleTriggerEventSource = {
  /** The name of the event source. */
  eventSourceName: EventSourceName;
  /** The identifier for the integration association. */
  integrationAssociationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleTriggerEventSourceSchema: Schema<RuleTriggerEventSource> = s.object<RuleTriggerEventSource>(
  {
    eventSourceName: eventSourceNameSchema,
    integrationAssociationId: s.optional(s.string()),
    _keysMap: {
      eventSourceName: "EventSourceName",
      integrationAssociationId: "IntegrationAssociationId",
    },
  },
  { additionalProperties: s.json() },
);
