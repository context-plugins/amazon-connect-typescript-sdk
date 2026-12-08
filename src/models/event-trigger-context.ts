import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelContextSchema, type ChannelContext } from "./channel-context.js";

export type EventTriggerContext = {
  sourceEvent?: string;
  channelContext?: ChannelContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTriggerContextSchema: Schema<EventTriggerContext> = s.object<EventTriggerContext>(
  {
    sourceEvent: s.optional(s.string()),
    channelContext: s.optional(s.lazy(() => channelContextSchema)),
  },
  { additionalProperties: s.json() },
);
