import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableSchema, type DataTable } from "./data-table.js";

export type DescribeDataTableResponse = {
  dataTable: DataTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDataTableResponseSchema: Schema<DescribeDataTableResponse> =
  s.object<DescribeDataTableResponse>(
    {
      dataTable: dataTableSchema,
      _keysMap: {
        dataTable: "DataTable",
      },
    },
    { additionalProperties: s.json() },
  );
