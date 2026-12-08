import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrimaryAttributeValueFilter = {
  /** The filter's attribute name. */
  attributeName: string;
  /** The filter's values. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const primaryAttributeValueFilterSchema: Schema<PrimaryAttributeValueFilter> =
  s.object<PrimaryAttributeValueFilter>(
    {
      attributeName: s.string(),
      values: s.array(s.string()),
      _keysMap: {
        attributeName: "AttributeName",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
