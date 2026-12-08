import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Denotes the class of traffic. Calls with different traffic types are handled differently by
 * Connect Customer. The default value is GENERAL. Use CAMPAIGN if EnableAnswerMachineDetection is
 * set to true. For all other cases, use GENERAL.
 */
export const TrafficType = {
  General: "GENERAL",
  Campaign: "CAMPAIGN",
} as const;
export type TrafficType = (typeof TrafficType)[keyof typeof TrafficType] | (string & {});

export const trafficTypeSchema: EnumSchema<TrafficType> = s.enumOf<TrafficType>(TrafficType);
