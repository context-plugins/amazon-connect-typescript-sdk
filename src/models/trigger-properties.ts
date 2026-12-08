import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledTriggerPropertiesSchema,
  type ScheduledTriggerProperties,
} from "./scheduled-trigger-properties.js";

export type TriggerProperties = {
  scheduled?: ScheduledTriggerProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerPropertiesSchema: Schema<TriggerProperties> = s.object<TriggerProperties>(
  {
    scheduled: s.optional(s.lazy(() => scheduledTriggerPropertiesSchema)),
    _keysMap: {
      scheduled: "Scheduled",
    },
  },
  { additionalProperties: s.json() },
);
