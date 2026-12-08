import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTriggerContextSchema, type EventTriggerContext } from "./event-trigger-context.js";

export type ProfileOutboundRequest = {
  clientToken: string;
  profileId: string;
  expirationTime?: Date;
  eventTriggerContext?: EventTriggerContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileOutboundRequestSchema: Schema<ProfileOutboundRequest> = s.object<ProfileOutboundRequest>(
  {
    clientToken: s.string(),
    profileId: s.string(),
    expirationTime: s.optional(s.dateTime()),
    eventTriggerContext: s.optional(s.lazy(() => eventTriggerContextSchema)),
  },
  { additionalProperties: s.json() },
);
