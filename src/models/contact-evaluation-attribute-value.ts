import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactEvaluationAttributeValue = {
  /** A string value for the attribute. */
  stringValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEvaluationAttributeValueSchema: Schema<ContactEvaluationAttributeValue> =
  s.object<ContactEvaluationAttributeValue>(
    {
      stringValue: s.optional(s.string()),
      _keysMap: {
        stringValue: "StringValue",
      },
    },
    { additionalProperties: s.json() },
  );
