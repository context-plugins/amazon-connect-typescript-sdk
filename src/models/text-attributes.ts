import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TextAttributes = {
  /** Attribute that defines rendering component and validation. */
  isMultiline: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const textAttributesSchema: Schema<TextAttributes> = s.object<TextAttributes>(
  {
    isMultiline: s.boolean(),
  },
  { additionalProperties: s.json() },
);
