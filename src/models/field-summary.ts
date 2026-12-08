import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldAttributesSchema, type FieldAttributes } from "./field-attributes.js";

export type FieldSummary = {
  /** The unique identifier of a field. */
  fieldId: string;
  /** The Amazon Resource Name (ARN) of the field. */
  fieldArn: string;
  /** Name of the field. */
  name: string;
  /** The type of a field. */
  type: string;
  /** The namespace of a field. */
  namespace: string;
  /** Exactly one member is set. */
  attributes?: FieldAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSummarySchema: Schema<FieldSummary> = s.object<FieldSummary>(
  {
    fieldId: s.string(),
    fieldArn: s.string(),
    name: s.string(),
    type: s.string(),
    namespace: s.string(),
    attributes: s.optional(s.lazy(() => fieldAttributesSchema)),
  },
  { additionalProperties: s.json() },
);
