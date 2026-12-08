import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeTypesSelectorSchema, type AttributeTypesSelector } from "./attribute-types-selector.js";
import { conflictResolutionSchema, type ConflictResolution } from "./conflict-resolution.js";
import { exportingConfigSchema, type ExportingConfig } from "./exporting-config.js";
import { matchingRuleSchema, type MatchingRule } from "./matching-rule.js";

export type RuleBasedMatchingRequest = {
  /** The flag that enables the rule-based matching process of duplicate profiles. */
  enabled: boolean;
  /**
   * Configures how the rule-based matching process should match profiles. You can have up to 15
   * MatchingRule in the MatchingRules.
   */
  matchingRules?: MatchingRule[];
  /** MatchingRule */
  maxAllowedRuleLevelForMerging?: number;
  /** Indicates the maximum allowed rule level. */
  maxAllowedRuleLevelForMatching?: number;
  attributeTypesSelector?: AttributeTypesSelector;
  conflictResolution?: ConflictResolution;
  exportingConfig?: ExportingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleBasedMatchingRequestSchema: Schema<RuleBasedMatchingRequest> =
  s.object<RuleBasedMatchingRequest>(
    {
      enabled: s.boolean(),
      matchingRules: s.optional(s.array(s.lazy(() => matchingRuleSchema))),
      maxAllowedRuleLevelForMerging: s.optional(s.int()),
      maxAllowedRuleLevelForMatching: s.optional(s.int()),
      attributeTypesSelector: s.optional(s.lazy(() => attributeTypesSelectorSchema)),
      conflictResolution: s.optional(s.lazy(() => conflictResolutionSchema)),
      exportingConfig: s.optional(s.lazy(() => exportingConfigSchema)),
      _keysMap: {
        enabled: "Enabled",
        matchingRules: "MatchingRules",
        maxAllowedRuleLevelForMerging: "MaxAllowedRuleLevelForMerging",
        maxAllowedRuleLevelForMatching: "MaxAllowedRuleLevelForMatching",
        attributeTypesSelector: "AttributeTypesSelector",
        conflictResolution: "ConflictResolution",
        exportingConfig: "ExportingConfig",
      },
    },
    { additionalProperties: s.json() },
  );
