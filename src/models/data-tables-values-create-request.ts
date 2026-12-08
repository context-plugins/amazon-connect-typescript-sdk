import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableValueSchema, type DataTableValue } from "./data-table-value.js";

export type DataTablesValuesCreateRequest = {
  /**
   * A list of values to create. Each value must specify the attribute name and optionally primary
   * values if the table has primary attributes.
   */
  values: DataTableValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesValuesCreateRequestSchema: Schema<DataTablesValuesCreateRequest> =
  s.object<DataTablesValuesCreateRequest>(
    {
      values: s.array(s.lazy(() => dataTableValueSchema)),
      _keysMap: {
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
