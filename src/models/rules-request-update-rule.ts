import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { preEvaluationFiltersSchema, type PreEvaluationFilters } from "./pre-evaluation-filters.js";
import { publishStatusSchema, type PublishStatus } from "./publish-status.js";
import { ruleActionSchema, type RuleAction } from "./rule-action.js";

export type RulesRequestUpdateRule = {
  /**
   * The name of the rule. You can change the name only if TriggerEventSource is one of the
   * following values: OnZendeskTicketCreate | OnZendeskTicketStatusUpdate | OnSalesforceCaseCreate
   */
  name: string;
  /** The conditions of the rule. */
  function: string;
  /** A list of actions to be run when the rule is triggered. */
  actions: RuleAction[];
  /** The publish status of the rule. */
  publishStatus: PublishStatus;
  preEvaluationFilters?: PreEvaluationFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesRequestUpdateRuleSchema: Schema<RulesRequestUpdateRule> = s.object<RulesRequestUpdateRule>(
  {
    name: s.string(),
    function: s.string(),
    actions: s.array(s.lazy(() => ruleActionSchema)),
    publishStatus: publishStatusSchema,
    preEvaluationFilters: s.optional(s.lazy(() => preEvaluationFiltersSchema)),
    _keysMap: {
      name: "Name",
      function: "Function",
      actions: "Actions",
      publishStatus: "PublishStatus",
      preEvaluationFilters: "PreEvaluationFilters",
    },
  },
  { additionalProperties: s.json() },
);
