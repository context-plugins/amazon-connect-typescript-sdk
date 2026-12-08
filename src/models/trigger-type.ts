import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of flow trigger. It can be OnDemand, Scheduled, or Event. */
export const TriggerType = {
  Scheduled: "Scheduled",
  Event: "Event",
  OnDemand: "OnDemand",
} as const;
export type TriggerType = (typeof TriggerType)[keyof typeof TriggerType] | (string & {});

export const triggerTypeSchema: EnumSchema<TriggerType> = s.enumOf<TriggerType>(TriggerType);
