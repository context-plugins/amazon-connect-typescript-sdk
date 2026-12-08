import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { textAttributesSchema, type TextAttributes } from "./text-attributes.js";

/** Exactly one member is set. */
export type FieldAttributes = {
  text?: TextAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldAttributesSchema: Schema<FieldAttributes> = s.object<FieldAttributes>(
  {
    text: s.optional(s.lazy(() => textAttributesSchema)),
  },
  { additionalProperties: s.json() },
);
