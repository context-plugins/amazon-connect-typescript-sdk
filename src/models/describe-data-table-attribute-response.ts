import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableAttributeSchema, type DataTableAttribute } from "./data-table-attribute.js";

export type DescribeDataTableAttributeResponse = {
  attribute: DataTableAttribute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDataTableAttributeResponseSchema: Schema<DescribeDataTableAttributeResponse> =
  s.object<DescribeDataTableAttributeResponse>(
    {
      attribute: dataTableAttributeSchema,
      _keysMap: {
        attribute: "Attribute",
      },
    },
    { additionalProperties: s.json() },
  );
