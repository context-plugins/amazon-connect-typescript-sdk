import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldOptionSchema, type FieldOption } from "./field-option.js";

export type DomainsFieldsOptionsRequest = {
  /** A list of FieldOption objects. */
  options: FieldOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsFieldsOptionsRequestSchema: Schema<DomainsFieldsOptionsRequest> =
  s.object<DomainsFieldsOptionsRequest>(
    {
      options: s.array(s.lazy(() => fieldOptionSchema)),
    },
    { additionalProperties: s.json() },
  );
