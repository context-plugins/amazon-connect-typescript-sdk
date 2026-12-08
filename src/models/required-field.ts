import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequiredField = {
  /** Unique identifier of a field. */
  fieldId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requiredFieldSchema: Schema<RequiredField> = s.object<RequiredField>(
  {
    fieldId: s.string(),
  },
  { additionalProperties: s.json() },
);
