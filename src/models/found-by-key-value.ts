import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FoundByKeyValue = {
  /** A searchable identifier of a customer profile. */
  keyName?: string;
  /** A list of key values. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const foundByKeyValueSchema: Schema<FoundByKeyValue> = s.object<FoundByKeyValue>(
  {
    keyName: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      keyName: "KeyName",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
