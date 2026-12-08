import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableValueSchema, type DataTableValue } from "./data-table-value.js";

export type DataTablesValuesUpdateRequest = {
  /**
   * A list of values to update, each including the current lock version to ensure optimistic
   * locking.
   */
  values: DataTableValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesValuesUpdateRequestSchema: Schema<DataTablesValuesUpdateRequest> =
  s.object<DataTablesValuesUpdateRequest>(
    {
      values: s.array(s.lazy(() => dataTableValueSchema)),
      _keysMap: {
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
