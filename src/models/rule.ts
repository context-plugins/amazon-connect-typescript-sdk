import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { preEvaluationFiltersSchema, type PreEvaluationFilters } from "./pre-evaluation-filters.js";
import { publishStatusSchema, type PublishStatus } from "./publish-status.js";
import { ruleActionSchema, type RuleAction } from "./rule-action.js";
import { ruleCapabilityTierSchema, type RuleCapabilityTier } from "./rule-capability-tier.js";
import { ruleTriggerEventSourceSchema, type RuleTriggerEventSource } from "./rule-trigger-event-source.js";

export type Rule = {
  /** The name of the rule. */
  name: string;
  /** A unique identifier for the rule. */
  ruleId: string;
  /** The Amazon Resource Name (ARN) of the rule. */
  ruleArn: string;
  triggerEventSource: RuleTriggerEventSource;
  /**
   * The list of capability tiers associated with the rule. Used for categorizing rules by
   * capability (for example, GenerativeAI).
   */
  ruleCapabilityTiers?: RuleCapabilityTier[];
  /** The conditions of the rule. */
  function: string;
  /** A list of actions to be run when the rule is triggered. */
  actions: RuleAction[];
  /** The publish status of the rule. */
  publishStatus: PublishStatus;
  preEvaluationFilters?: PreEvaluationFilters;
  /** The timestamp for when the rule was created. */
  createdTime: Date;
  /** The timestamp for the when the rule was last updated. */
  lastUpdatedTime: Date;
  /** The Amazon Resource Name (ARN) of the user who last updated the rule. */
  lastUpdatedBy: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSchema: Schema<Rule> = s.object<Rule>(
  {
    name: s.string(),
    ruleId: s.string(),
    ruleArn: s.string(),
    triggerEventSource: ruleTriggerEventSourceSchema,
    ruleCapabilityTiers: s.optional(s.array(s.lazy(() => ruleCapabilityTierSchema))),
    function: s.string(),
    actions: s.array(s.lazy(() => ruleActionSchema)),
    publishStatus: publishStatusSchema,
    preEvaluationFilters: s.optional(s.lazy(() => preEvaluationFiltersSchema)),
    createdTime: s.dateTime(),
    lastUpdatedTime: s.dateTime(),
    lastUpdatedBy: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      ruleId: "RuleId",
      ruleArn: "RuleArn",
      triggerEventSource: "TriggerEventSource",
      ruleCapabilityTiers: "RuleCapabilityTiers",
      function: "Function",
      actions: "Actions",
      publishStatus: "PublishStatus",
      preEvaluationFilters: "PreEvaluationFilters",
      createdTime: "CreatedTime",
      lastUpdatedTime: "LastUpdatedTime",
      lastUpdatedBy: "LastUpdatedBy",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
