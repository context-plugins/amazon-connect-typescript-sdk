import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseRuleDetailsSchema, type CaseRuleDetails } from "./case-rule-details.js";

export type DomainsCaseRulesRequestUpdateCaseRule = {
  /** Name of the case rule. */
  name?: string;
  /** Description of a case rule. */
  description?: string;
  /** Exactly one member is set. */
  rule?: CaseRuleDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCaseRulesRequestUpdateCaseRuleSchema: Schema<DomainsCaseRulesRequestUpdateCaseRule> =
  s.object<DomainsCaseRulesRequestUpdateCaseRule>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      rule: s.optional(s.lazy(() => caseRuleDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
