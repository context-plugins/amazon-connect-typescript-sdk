import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data level that concurrent value edits are locked on. One of DATA_TABLE, PRIMARY_VALUE,
 * ATTRIBUTE, VALUE, and NONE. NONE is the default if unspecified. This determines how concurrent
 * edits are handled when multiple users attempt to modify values simultaneously.
 */
export const ValueLockLevelDataTablesRequest = {
  None: "NONE",
  DataTable: "DATA_TABLE",
  PrimaryValue: "PRIMARY_VALUE",
  Attribute: "ATTRIBUTE",
  Value: "VALUE",
} as const;
export type ValueLockLevelDataTablesRequest =
  | (typeof ValueLockLevelDataTablesRequest)[keyof typeof ValueLockLevelDataTablesRequest]
  | (string & {});

export const valueLockLevelDataTablesRequestSchema: EnumSchema<ValueLockLevelDataTablesRequest> =
  s.enumOf<ValueLockLevelDataTablesRequest>(ValueLockLevelDataTablesRequest);
