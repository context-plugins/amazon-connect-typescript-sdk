import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The direction from StartPosition from which to retrieve message. Default: BACKWARD when no
 * StartPosition is provided, FORWARD with StartPosition.
 */
export const ScanDirection = {
  Forward: "FORWARD",
  Backward: "BACKWARD",
} as const;
export type ScanDirection = (typeof ScanDirection)[keyof typeof ScanDirection] | (string & {});

export const scanDirectionSchema: EnumSchema<ScanDirection> = s.enumOf<ScanDirection>(ScanDirection);
