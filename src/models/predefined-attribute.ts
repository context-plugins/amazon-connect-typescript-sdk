import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predefinedAttributeConfigurationSchema,
  type PredefinedAttributeConfiguration,
} from "./predefined-attribute-configuration.js";
import {
  predefinedAttributeValuesSchema,
  type PredefinedAttributeValues,
} from "./predefined-attribute-values.js";

export type PredefinedAttribute = {
  /** The name of the predefined attribute. */
  name?: string;
  /** Exactly one member is set. */
  values?: PredefinedAttributeValues;
  /**
   * Values that enable you to categorize your predefined attributes. You can use them in custom UI
   * elements across the Connect Customer admin website.
   */
  purposes?: string[];
  attributeConfiguration?: PredefinedAttributeConfiguration;
  /** Last modified time. */
  lastModifiedTime?: Date;
  /** Last modified region. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predefinedAttributeSchema: Schema<PredefinedAttribute> = s.object<PredefinedAttribute>(
  {
    name: s.optional(s.string()),
    values: s.optional(s.lazy(() => predefinedAttributeValuesSchema)),
    purposes: s.optional(s.array(s.string())),
    attributeConfiguration: s.optional(s.lazy(() => predefinedAttributeConfigurationSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      values: "Values",
      purposes: "Purposes",
      attributeConfiguration: "AttributeConfiguration",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
