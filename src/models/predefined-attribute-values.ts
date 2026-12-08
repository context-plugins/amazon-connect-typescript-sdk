import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type PredefinedAttributeValues = {
  /** Predefined attribute values of type string list. */
  stringList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predefinedAttributeValuesSchema: Schema<PredefinedAttributeValues> =
  s.object<PredefinedAttributeValues>(
    {
      stringList: s.optional(s.array(s.string())),
      _keysMap: {
        stringList: "StringList",
      },
    },
    { additionalProperties: s.json() },
  );
