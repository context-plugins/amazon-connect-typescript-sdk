import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldErrorSchema, type FieldError } from "./field-error.js";
import { getFieldResponseSchema, type GetFieldResponse } from "./get-field-response.js";

export type BatchGetFieldResponse = {
  /** A list of detailed field information. */
  fields: GetFieldResponse[];
  /** A list of field errors. */
  errors: FieldError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetFieldResponseSchema: Schema<BatchGetFieldResponse> = s.object<BatchGetFieldResponse>(
  {
    fields: s.array(s.lazy(() => getFieldResponseSchema)),
    errors: s.array(s.lazy(() => fieldErrorSchema)),
  },
  { additionalProperties: s.json() },
);
