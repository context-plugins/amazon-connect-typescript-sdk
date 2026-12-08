import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RuleCapabilityTier = {
  GenerativeAi: "GenerativeAI",
} as const;
export type RuleCapabilityTier = (typeof RuleCapabilityTier)[keyof typeof RuleCapabilityTier] | (string & {});

export const ruleCapabilityTierSchema: EnumSchema<RuleCapabilityTier> =
  s.enumOf<RuleCapabilityTier>(RuleCapabilityTier);
