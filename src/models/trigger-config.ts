import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { triggerPropertiesSchema, type TriggerProperties } from "./trigger-properties.js";
import { triggerTypeSchema, type TriggerType } from "./trigger-type.js";

export type TriggerConfig = {
  /** Specifies the type of flow trigger. It can be OnDemand, Scheduled, or Event. */
  triggerType: TriggerType;
  triggerProperties?: TriggerProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerConfigSchema: Schema<TriggerConfig> = s.object<TriggerConfig>(
  {
    triggerType: triggerTypeSchema,
    triggerProperties: s.optional(s.lazy(() => triggerPropertiesSchema)),
    _keysMap: {
      triggerType: "TriggerType",
      triggerProperties: "TriggerProperties",
    },
  },
  { additionalProperties: s.json() },
);
