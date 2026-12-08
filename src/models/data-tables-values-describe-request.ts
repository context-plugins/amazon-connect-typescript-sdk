import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTableValueIdentifierSchema,
  type DataTableValueIdentifier,
} from "./data-table-value-identifier.js";

export type DataTablesValuesDescribeRequest = {
  /**
   * A list of value identifiers to retrieve, each specifying primary values and attribute names.
   */
  values: DataTableValueIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesValuesDescribeRequestSchema: Schema<DataTablesValuesDescribeRequest> =
  s.object<DataTablesValuesDescribeRequest>(
    {
      values: s.array(s.lazy(() => dataTableValueIdentifierSchema)),
      _keysMap: {
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
