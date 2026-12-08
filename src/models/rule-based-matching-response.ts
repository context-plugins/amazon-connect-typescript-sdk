import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeTypesSelectorSchema, type AttributeTypesSelector } from "./attribute-types-selector.js";
import { conflictResolutionSchema, type ConflictResolution } from "./conflict-resolution.js";
import { exportingConfigSchema, type ExportingConfig } from "./exporting-config.js";
import { matchingRuleSchema, type MatchingRule } from "./matching-rule.js";
import {
  statusAmazonConnectServiceDomainApiSchema,
  type StatusAmazonConnectServiceDomainApi,
} from "./status-amazon-connect-service-domain-api.js";

export type RuleBasedMatchingResponse = {
  /** The flag that enables the rule-based matching process of duplicate profiles. */
  enabled?: boolean;
  /**
   * Configures how the rule-based matching process should match profiles. You can have up to 15
   * MatchingRule in the MatchingRules.
   */
  matchingRules?: MatchingRule[];
  /**
   * PENDING The first status after configuration a rule-based matching rule. If it is an existing
   * domain, the rule-based Identity Resolution waits one hour before creating the matching rule. If
   * it is a new domain, the system will skip the PENDING stage. IN_PROGRESS The system is creating
   * the rule-based matching rule. Under this status, the system is evaluating the existing data and
   * you can no longer change the Rule-based matching configuration. ACTIVE The rule is ready to
   * use. You can change the rule a day after the status is in ACTIVE.
   */
  status?: StatusAmazonConnectServiceDomainApi;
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

export const ruleBasedMatchingResponseSchema: Schema<RuleBasedMatchingResponse> =
  s.object<RuleBasedMatchingResponse>(
    {
      enabled: s.optional(s.boolean()),
      matchingRules: s.optional(s.array(s.lazy(() => matchingRuleSchema))),
      status: s.optional(s.lazy(() => statusAmazonConnectServiceDomainApiSchema)),
      maxAllowedRuleLevelForMerging: s.optional(s.int()),
      maxAllowedRuleLevelForMatching: s.optional(s.int()),
      attributeTypesSelector: s.optional(s.lazy(() => attributeTypesSelectorSchema)),
      conflictResolution: s.optional(s.lazy(() => conflictResolutionSchema)),
      exportingConfig: s.optional(s.lazy(() => exportingConfigSchema)),
      _keysMap: {
        enabled: "Enabled",
        matchingRules: "MatchingRules",
        status: "Status",
        maxAllowedRuleLevelForMerging: "MaxAllowedRuleLevelForMerging",
        maxAllowedRuleLevelForMatching: "MaxAllowedRuleLevelForMatching",
        attributeTypesSelector: "AttributeTypesSelector",
        conflictResolution: "ConflictResolution",
        exportingConfig: "ExportingConfig",
      },
    },
    { additionalProperties: s.json() },
  );
