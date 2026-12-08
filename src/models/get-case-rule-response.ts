import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseRuleDetailsSchema, type CaseRuleDetails } from "./case-rule-details.js";

export type GetCaseRuleResponse = {
  /** Unique identifier of a case rule. */
  caseRuleId: string;
  /** Name of the case rule. */
  name: string;
  /** The Amazon Resource Name (ARN) of the case rule. */
  caseRuleArn: string;
  /** Exactly one member is set. */
  rule: CaseRuleDetails;
  /** Description of a case rule. */
  description?: string;
  /** Indicates whether the resource has been deleted. */
  deleted?: boolean;
  /** Timestamp when the resource was created. */
  createdTime?: Date;
  /** Timestamp when the resource was created or last modified. */
  lastModifiedTime?: Date;
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCaseRuleResponseSchema: Schema<GetCaseRuleResponse> = s.object<GetCaseRuleResponse>(
  {
    caseRuleId: s.string(),
    name: s.string(),
    caseRuleArn: s.string(),
    rule: caseRuleDetailsSchema,
    description: s.optional(s.string()),
    deleted: s.optional(s.boolean()),
    createdTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
