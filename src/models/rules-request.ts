import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { preEvaluationFiltersSchema, type PreEvaluationFilters } from "./pre-evaluation-filters.js";
import { publishStatusSchema, type PublishStatus } from "./publish-status.js";
import { ruleActionSchema, type RuleAction } from "./rule-action.js";
import { ruleTriggerEventSourceSchema, type RuleTriggerEventSource } from "./rule-trigger-event-source.js";

export type RulesRequest = {
  /** A unique name for the rule. */
  name: string;
  triggerEventSource: RuleTriggerEventSource;
  /** The conditions of the rule. */
  function: string;
  /** A list of actions to be run when the rule is triggered. */
  actions: RuleAction[];
  /** The publish status of the rule. */
  publishStatus: PublishStatus;
  preEvaluationFilters?: PreEvaluationFilters;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesRequestSchema: Schema<RulesRequest> = s.object<RulesRequest>(
  {
    name: s.string(),
    triggerEventSource: ruleTriggerEventSourceSchema,
    function: s.string(),
    actions: s.array(s.lazy(() => ruleActionSchema)),
    publishStatus: publishStatusSchema,
    preEvaluationFilters: s.optional(s.lazy(() => preEvaluationFiltersSchema)),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      triggerEventSource: "TriggerEventSource",
      function: "Function",
      actions: "Actions",
      publishStatus: "PublishStatus",
      preEvaluationFilters: "PreEvaluationFilters",
      clientToken: "ClientToken",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
