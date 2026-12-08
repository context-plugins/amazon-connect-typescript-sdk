import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UrlReference = {
  /** Identifier of the URL reference. */
  name?: string;
  /** A valid URL. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const urlReferenceSchema: Schema<UrlReference> = s.object<UrlReference>(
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
