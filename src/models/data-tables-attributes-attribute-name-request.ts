import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationSchema, type Validation } from "./validation.js";
import {
  valueTypeDataTablesAttributesAttributeNameRequestSchema,
  type ValueTypeDataTablesAttributesAttributeNameRequest,
} from "./value-type-data-tables-attributes-attribute-name-request.js";

export type DataTablesAttributesAttributeNameRequest = {
  /**
   * The new name for the attribute. Must conform to Connect human readable string specification and
   * be unique within the data table.
   */
  name: string;
  /**
   * The updated value type for the attribute. When changing value types, existing values are not
   * deleted but may return default values if incompatible.
   */
  valueType: ValueTypeDataTablesAttributesAttributeNameRequest;
  /** The updated description for the attribute. */
  description?: string;
  /**
   * Whether the attribute should be treated as a primary key. Converting to primary attribute
   * requires existing values to maintain uniqueness.
   */
  primary?: boolean;
  validation?: Validation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesAttributesAttributeNameRequestSchema: Schema<DataTablesAttributesAttributeNameRequest> =
  s.object<DataTablesAttributesAttributeNameRequest>(
    {
      name: s.string(),
      valueType: valueTypeDataTablesAttributesAttributeNameRequestSchema,
      description: s.optional(s.string()),
      primary: s.optional(s.boolean()),
      validation: s.optional(s.lazy(() => validationSchema)),
      _keysMap: {
        name: "Name",
        valueType: "ValueType",
        description: "Description",
        primary: "Primary",
        validation: "Validation",
      },
    },
    { additionalProperties: s.json() },
  );
