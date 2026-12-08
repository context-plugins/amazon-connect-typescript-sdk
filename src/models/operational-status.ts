import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the status is open or closed during the override period. This status determines
 * how the override modifies the base hours of operation schedule.
 */
export const OperationalStatus = {
  Open: "OPEN",
  Closed: "CLOSED",
} as const;
export type OperationalStatus = (typeof OperationalStatus)[keyof typeof OperationalStatus] | (string & {});

export const operationalStatusSchema: EnumSchema<OperationalStatus> =
  s.enumOf<OperationalStatus>(OperationalStatus);
