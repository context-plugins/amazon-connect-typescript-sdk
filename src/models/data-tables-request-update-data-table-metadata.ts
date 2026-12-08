import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  valueLockLevelDataTablesRequestUpdateDataTableMetadataSchema,
  type ValueLockLevelDataTablesRequestUpdateDataTableMetadata,
} from "./value-lock-level-data-tables-request-update-data-table-metadata.js";

export type DataTablesRequestUpdateDataTableMetadata = {
  /**
   * The updated name for the data table. Must conform to Connect human readable string
   * specification and have 1-127 characters. Must be unique for the instance using case-insensitive
   * comparison.
   */
  name: string;
  /**
   * The updated description for the data table. Must conform to Connect human readable string
   * specification and have 0-250 characters.
   */
  description?: string;
  /**
   * The updated value lock level for the data table. One of DATA_TABLE, PRIMARY_VALUE, ATTRIBUTE,
   * VALUE, and NONE.
   */
  valueLockLevel: ValueLockLevelDataTablesRequestUpdateDataTableMetadata;
  /** The updated IANA timezone identifier to use when resolving time based dynamic values. */
  timeZone: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesRequestUpdateDataTableMetadataSchema: Schema<DataTablesRequestUpdateDataTableMetadata> =
  s.object<DataTablesRequestUpdateDataTableMetadata>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      valueLockLevel: valueLockLevelDataTablesRequestUpdateDataTableMetadataSchema,
      timeZone: s.string(),
      _keysMap: {
        name: "Name",
        description: "Description",
        valueLockLevel: "ValueLockLevel",
        timeZone: "TimeZone",
      },
    },
    { additionalProperties: s.json() },
  );
