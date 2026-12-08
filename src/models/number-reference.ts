import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumberReference = {
  /** Identifier of the number reference. */
  name?: string;
  /** A valid number. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const numberReferenceSchema: Schema<NumberReference> = s.object<NumberReference>(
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
