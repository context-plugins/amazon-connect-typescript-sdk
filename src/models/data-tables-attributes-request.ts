import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationSchema, type Validation } from "./validation.js";
import {
  valueTypeDataTablesAttributesRequestSchema,
  type ValueTypeDataTablesAttributesRequest,
} from "./value-type-data-tables-attributes-request.js";

export type DataTablesAttributesRequest = {
  /**
   * The name for the attribute. Must conform to Connect human readable string specification and
   * have 1-127 characters. Must not start with the reserved case insensitive values 'connect:' and
   * 'aws:'. Whitespace trimmed before persisting. Must be unique for the data table using
   * case-insensitive comparison.
   */
  name: string;
  /**
   * The type of value allowed or the resultant type after the value's expression is evaluated. Must
   * be one of TEXT, TEXT_LIST, NUMBER, NUMBER_LIST, and BOOLEAN.
   */
  valueType: ValueTypeDataTablesAttributesRequest;
  /**
   * An optional description for the attribute. Must conform to Connect human readable string
   * specification and have 0-250 characters. Whitespace trimmed before persisting.
   */
  description?: string;
  /**
   * Optional boolean that defaults to false. Determines if the value is used to identify a record
   * in the table. Values for primary attributes must not be expressions.
   */
  primary?: boolean;
  validation?: Validation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesAttributesRequestSchema: Schema<DataTablesAttributesRequest> =
  s.object<DataTablesAttributesRequest>(
    {
      name: s.string(),
      valueType: valueTypeDataTablesAttributesRequestSchema,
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
