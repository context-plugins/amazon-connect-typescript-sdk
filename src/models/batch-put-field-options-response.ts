import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldOptionErrorSchema, type FieldOptionError } from "./field-option-error.js";

export type BatchPutFieldOptionsResponse = {
  /** A list of field errors. */
  errors?: FieldOptionError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutFieldOptionsResponseSchema: Schema<BatchPutFieldOptionsResponse> =
  s.object<BatchPutFieldOptionsResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => fieldOptionErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
