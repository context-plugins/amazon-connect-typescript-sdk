import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls whether Contact Lens rules are evaluated for the contact. Valid values: Enable |
 * Disable.
 */
export const BehaviorRulesConfiguration = {
  Enable: "Enable",
  Disable: "Disable",
} as const;
export type BehaviorRulesConfiguration =
  | (typeof BehaviorRulesConfiguration)[keyof typeof BehaviorRulesConfiguration]
  | (string & {});

export const behaviorRulesConfigurationSchema: EnumSchema<BehaviorRulesConfiguration> =
  s.enumOf<BehaviorRulesConfiguration>(BehaviorRulesConfiguration);
