import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseRuleIdentifierSchema, type CaseRuleIdentifier } from "./case-rule-identifier.js";

export type DomainsRulesBatchRequest = {
  /** A list of case rule identifiers. */
  caseRules: CaseRuleIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsRulesBatchRequestSchema: Schema<DomainsRulesBatchRequest> =
  s.object<DomainsRulesBatchRequest>(
    {
      caseRules: s.array(s.lazy(() => caseRuleIdentifierSchema)),
    },
    { additionalProperties: s.json() },
  );
