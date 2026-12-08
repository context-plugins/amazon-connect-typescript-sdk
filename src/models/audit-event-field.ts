import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auditEventFieldValueUnionSchema,
  type AuditEventFieldValueUnion,
} from "./audit-event-field-value-union.js";

export type AuditEventField = {
  /** Unique identifier of field in an Audit History entry. */
  eventFieldId: string;
  /** Exactly one member is set. */
  oldValue?: AuditEventFieldValueUnion;
  /** Exactly one member is set. */
  newValue: AuditEventFieldValueUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditEventFieldSchema: Schema<AuditEventField> = s.object<AuditEventField>(
  {
    eventFieldId: s.string(),
    oldValue: s.optional(s.lazy(() => auditEventFieldValueUnionSchema)),
    newValue: auditEventFieldValueUnionSchema,
  },
  { additionalProperties: s.json() },
);
