import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldItemSchema, type FieldItem } from "./field-item.js";

export type FieldGroup = {
  /** Name of the field group. */
  name?: string;
  /** Represents an ordered list containing field related information. */
  fields: FieldItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldGroupSchema: Schema<FieldGroup> = s.object<FieldGroup>(
  {
    name: s.optional(s.string()),
    fields: s.array(s.lazy(() => fieldItemSchema)),
  },
  { additionalProperties: s.json() },
);
