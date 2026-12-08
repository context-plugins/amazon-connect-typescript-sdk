import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseRuleDetailsSchema, type CaseRuleDetails } from "./case-rule-details.js";

export type DomainsCaseRulesRequest = {
  /** Name of the case rule. */
  name: string;
  /** The description of a case rule. */
  description?: string;
  /** Exactly one member is set. */
  rule: CaseRuleDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCaseRulesRequestSchema: Schema<DomainsCaseRulesRequest> =
  s.object<DomainsCaseRulesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      rule: caseRuleDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
