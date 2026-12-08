import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFieldResponse = {
  /** The unique identifier of a field. */
  fieldId: string;
  /** The Amazon Resource Name (ARN) of the field. */
  fieldArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFieldResponseSchema: Schema<CreateFieldResponse> = s.object<CreateFieldResponse>(
  {
    fieldId: s.string(),
    fieldArn: s.string(),
  },
  { additionalProperties: s.json() },
);
