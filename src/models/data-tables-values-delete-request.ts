import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTableDeleteValueIdentifierSchema,
  type DataTableDeleteValueIdentifier,
} from "./data-table-delete-value-identifier.js";

export type DataTablesValuesDeleteRequest = {
  /**
   * A list of value identifiers to delete, each specifying primary values, attribute name, and lock
   * version information.
   */
  values: DataTableDeleteValueIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesValuesDeleteRequestSchema: Schema<DataTablesValuesDeleteRequest> =
  s.object<DataTablesValuesDeleteRequest>(
    {
      values: s.array(s.lazy(() => dataTableDeleteValueIdentifierSchema)),
      _keysMap: {
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
