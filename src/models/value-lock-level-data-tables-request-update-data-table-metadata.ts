import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The updated value lock level for the data table. One of DATA_TABLE, PRIMARY_VALUE, ATTRIBUTE,
 * VALUE, and NONE.
 */
export const ValueLockLevelDataTablesRequestUpdateDataTableMetadata = {
  None: "NONE",
  DataTable: "DATA_TABLE",
  PrimaryValue: "PRIMARY_VALUE",
  Attribute: "ATTRIBUTE",
  Value: "VALUE",
} as const;
export type ValueLockLevelDataTablesRequestUpdateDataTableMetadata =
  | (typeof ValueLockLevelDataTablesRequestUpdateDataTableMetadata)[keyof typeof ValueLockLevelDataTablesRequestUpdateDataTableMetadata]
  | (string & {});

export const valueLockLevelDataTablesRequestUpdateDataTableMetadataSchema: EnumSchema<ValueLockLevelDataTablesRequestUpdateDataTableMetadata> =
  s.enumOf<ValueLockLevelDataTablesRequestUpdateDataTableMetadata>(
    ValueLockLevelDataTablesRequestUpdateDataTableMetadata,
  );
