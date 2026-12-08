import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessTypeSchema, type AccessType } from "./access-type.js";

export type PrimaryAttributeValue = {
  /** The value's access type. */
  accessType?: AccessType;
  /** The value's attribute name. */
  attributeName?: string;
  /** The value's values. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const primaryAttributeValueSchema: Schema<PrimaryAttributeValue> = s.object<PrimaryAttributeValue>(
  {
    accessType: s.optional(s.lazy(() => accessTypeSchema)),
    attributeName: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      accessType: "AccessType",
      attributeName: "AttributeName",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
