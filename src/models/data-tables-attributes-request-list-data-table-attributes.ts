import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataTablesAttributesRequestListDataTableAttributes = {
  /**
   * Optional list of specific attribute IDs to retrieve. Used for CloudFormation to effectively
   * describe attributes by ID. If NextToken is provided, this parameter is ignored.
   */
  attributeIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesAttributesRequestListDataTableAttributesSchema: Schema<DataTablesAttributesRequestListDataTableAttributes> =
  s.object<DataTablesAttributesRequestListDataTableAttributes>(
    {
      attributeIds: s.optional(s.array(s.string())),
      _keysMap: {
        attributeIds: "AttributeIds",
      },
    },
    { additionalProperties: s.json() },
  );
