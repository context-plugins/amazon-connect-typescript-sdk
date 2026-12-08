import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputPredefinedAttributeConfiguration = {
  /**
   * When this parameter is set to true, Connect Customer enforces strict validation on the specific
   * values, if the values are predefined in attributes. The contact will store only valid and
   * predefined values for the predefined attribute key.
   */
  enableValueValidationOnAssociation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputPredefinedAttributeConfigurationSchema: Schema<InputPredefinedAttributeConfiguration> =
  s.object<InputPredefinedAttributeConfiguration>(
    {
      enableValueValidationOnAssociation: s.optional(s.boolean()),
      _keysMap: {
        enableValueValidationOnAssociation: "EnableValueValidationOnAssociation",
      },
    },
    { additionalProperties: s.json() },
  );
