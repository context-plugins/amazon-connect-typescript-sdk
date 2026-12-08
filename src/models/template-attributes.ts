import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TemplateAttributes = {
  /**
   * An object that specifies the custom attributes values to use for variables in the message
   * template. This object contains different categories of key-value pairs. Each key defines a
   * variable or placeholder in the message template.
   */
  customAttributes?: Record<string, string>;
  /**
   * An object that specifies the customer profile attributes values to use for variables in the
   * message template. This object contains different categories of key-value pairs. Each key
   * defines a variable or placeholder in the message template.
   */
  customerProfileAttributes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateAttributesSchema: Schema<TemplateAttributes> = s.object<TemplateAttributes>(
  {
    customAttributes: s.optional(s.record(s.string(), s.string())),
    customerProfileAttributes: s.optional(s.string()),
    _keysMap: {
      customAttributes: "CustomAttributes",
      customerProfileAttributes: "CustomerProfileAttributes",
    },
  },
  { additionalProperties: s.json() },
);
