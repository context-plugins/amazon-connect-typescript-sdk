import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldValueUnionSchema, type FieldValueUnion } from "./field-value-union.js";

export type FieldValue = {
  /** Unique identifier of a field. */
  id: string;
  value: FieldValueUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValueSchema: Schema<FieldValue> = s.object<FieldValue>(
  {
    id: s.string(),
    value: fieldValueUnionSchema,
    _keysMap: {
      id: "Id",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
