import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { behaviorTypeSchema, type BehaviorType } from "./behavior-type.js";

export type CrossChannelBehavior = {
  /** Specifies the other channels that can be routed to an agent handling their current channel. */
  behaviorType: BehaviorType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossChannelBehaviorSchema: Schema<CrossChannelBehavior> = s.object<CrossChannelBehavior>(
  {
    behaviorType: behaviorTypeSchema,
    _keysMap: {
      behaviorType: "BehaviorType",
    },
  },
  { additionalProperties: s.json() },
);
