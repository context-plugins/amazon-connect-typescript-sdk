import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldAttributesSchema, type FieldAttributes } from "./field-attributes.js";

export type DomainsFieldsRequestUpdateField = {
  /** The name of the field. */
  name?: string;
  /** The description of a field. */
  description?: string;
  /** Exactly one member is set. */
  attributes?: FieldAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsFieldsRequestUpdateFieldSchema: Schema<DomainsFieldsRequestUpdateField> =
  s.object<DomainsFieldsRequestUpdateField>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      attributes: s.optional(s.lazy(() => fieldAttributesSchema)),
    },
    { additionalProperties: s.json() },
  );
