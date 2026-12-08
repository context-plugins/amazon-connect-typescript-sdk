import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TemplateRule = {
  /** Unique identifier of a case rule. */
  caseRuleId: string;
  /** Unique identifier of a field. */
  fieldId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateRuleSchema: Schema<TemplateRule> = s.object<TemplateRule>(
  {
    caseRuleId: s.string(),
    fieldId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
