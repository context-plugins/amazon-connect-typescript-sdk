import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type CasesFieldValueUnion = {
  /** String value type. */
  stringValue?: string;
  /** Can be either null, or have a Double number value type. Only one value can be provided. */
  doubleValue?: number;
  /** Can be either null, or have a Boolean value type. Only one value can be provided. */
  booleanValue?: boolean;
  emptyValue?: Record<string, unknown>;
  /** Represents the user that performed the audit. */
  userArnValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesFieldValueUnionSchema: Schema<CasesFieldValueUnion> = s.object<CasesFieldValueUnion>(
  {
    stringValue: s.optional(s.string()),
    doubleValue: s.optional(s.float64()),
    booleanValue: s.optional(s.boolean()),
    emptyValue: s.optional(s.record(s.string(), s.unknown())),
    userArnValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
