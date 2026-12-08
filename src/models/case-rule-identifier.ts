import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaseRuleIdentifier = {
  /** Unique identifier of a case rule. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseRuleIdentifierSchema: Schema<CaseRuleIdentifier> = s.object<CaseRuleIdentifier>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
