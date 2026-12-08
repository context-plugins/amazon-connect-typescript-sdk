import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls whether redaction is applied to the analytics output. Valid values: Enable | Disable.
 */
export const Behavior = {
  Enable: "Enable",
  Disable: "Disable",
} as const;
export type Behavior = (typeof Behavior)[keyof typeof Behavior] | (string & {});

export const behaviorSchema: EnumSchema<Behavior> = s.enumOf<Behavior>(Behavior);
