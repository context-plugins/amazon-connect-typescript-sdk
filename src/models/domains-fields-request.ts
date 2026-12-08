import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldAttributesSchema, type FieldAttributes } from "./field-attributes.js";

export type DomainsFieldsRequest = {
  /** The name of the field. */
  name: string;
  /** Defines the data type, some system constraints, and default display of the field. */
  type: string;
  /** The description of the field. */
  description?: string;
  /** Exactly one member is set. */
  attributes?: FieldAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsFieldsRequestSchema: Schema<DomainsFieldsRequest> = s.object<DomainsFieldsRequest>(
  {
    name: s.string(),
    type: s.string(),
    description: s.optional(s.string()),
    attributes: s.optional(s.lazy(() => fieldAttributesSchema)),
  },
  { additionalProperties: s.json() },
);
