import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StringReference = {
  /** Identifier of the string reference. */
  name?: string;
  /** A valid string. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringReferenceSchema: Schema<StringReference> = s.object<StringReference>(
  {
    name: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
