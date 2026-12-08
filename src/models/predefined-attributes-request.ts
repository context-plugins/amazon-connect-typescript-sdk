import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputPredefinedAttributeConfigurationSchema,
  type InputPredefinedAttributeConfiguration,
} from "./input-predefined-attribute-configuration.js";
import {
  predefinedAttributeValuesSchema,
  type PredefinedAttributeValues,
} from "./predefined-attribute-values.js";

export type PredefinedAttributesRequest = {
  /** The name of the predefined attribute. */
  name: string;
  /** Exactly one member is set. */
  values?: PredefinedAttributeValues;
  /**
   * Values that enable you to categorize your predefined attributes. You can use them in custom UI
   * elements across the Connect Customer admin website.
   */
  purposes?: string[];
  attributeConfiguration?: InputPredefinedAttributeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predefinedAttributesRequestSchema: Schema<PredefinedAttributesRequest> =
  s.object<PredefinedAttributesRequest>(
    {
      name: s.string(),
      values: s.optional(s.lazy(() => predefinedAttributeValuesSchema)),
      purposes: s.optional(s.array(s.string())),
      attributeConfiguration: s.optional(s.lazy(() => inputPredefinedAttributeConfigurationSchema)),
      _keysMap: {
        name: "Name",
        values: "Values",
        purposes: "Purposes",
        attributeConfiguration: "AttributeConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
