import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data level that concurrent value edits are locked on. One of DATA_TABLE, PRIMARY_VALUE,
 * ATTRIBUTE, VALUE, and NONE. Determines how concurrent edits are handled when multiple users
 * attempt to modify values simultaneously.
 */
export const ValueLockLevel = {
  None: "NONE",
  DataTable: "DATA_TABLE",
  PrimaryValue: "PRIMARY_VALUE",
  Attribute: "ATTRIBUTE",
  Value: "VALUE",
} as const;
export type ValueLockLevel = (typeof ValueLockLevel)[keyof typeof ValueLockLevel] | (string & {});

export const valueLockLevelSchema: EnumSchema<ValueLockLevel> = s.enumOf<ValueLockLevel>(ValueLockLevel);
