import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AuditEventFieldValueUnion = {
  /** Can be either null, or have a String value type. Only one value can be provided. */
  stringValue?: string;
  /** Can be either null, or have a Double value type. Only one value can be provided. */
  doubleValue?: number;
  /** Can be either null, or have a Boolean value type. Only one value can be provided. */
  booleanValue?: boolean;
  emptyValue?: Record<string, unknown>;
  /**
   * Can be either null, or have a String value type formatted as an ARN. Only one value can be
   * provided.
   */
  userArnValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditEventFieldValueUnionSchema: Schema<AuditEventFieldValueUnion> =
  s.object<AuditEventFieldValueUnion>(
    {
      stringValue: s.optional(s.string()),
      doubleValue: s.optional(s.float64()),
      booleanValue: s.optional(s.boolean()),
      emptyValue: s.optional(s.record(s.string(), s.unknown())),
      userArnValue: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
