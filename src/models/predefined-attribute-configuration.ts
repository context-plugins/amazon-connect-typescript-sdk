import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PredefinedAttributeConfiguration = {
  /**
   * When this parameter is set to true, Connect Customer enforces strict validation on the specific
   * values, if the values are predefined in attributes. The contact will store only valid and
   * predefined values for teh predefined attribute key.
   */
  enableValueValidationOnAssociation?: boolean;
  /**
   * A boolean flag used to indicate whether a predefined attribute should be displayed in the
   * Connect Customer admin website.
   */
  isReadOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predefinedAttributeConfigurationSchema: Schema<PredefinedAttributeConfiguration> =
  s.object<PredefinedAttributeConfiguration>(
    {
      enableValueValidationOnAssociation: s.optional(s.boolean()),
      isReadOnly: s.optional(s.boolean()),
      _keysMap: {
        enableValueValidationOnAssociation: "EnableValueValidationOnAssociation",
        isReadOnly: "IsReadOnly",
      },
    },
    { additionalProperties: s.json() },
  );
