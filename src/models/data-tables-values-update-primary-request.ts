import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";
import { primaryValueSchema, type PrimaryValue } from "./primary-value.js";

export type DataTablesValuesUpdatePrimaryRequest = {
  /**
   * The current primary values for the record. Required and must include values for all primary
   * attributes. Fails if the table has primary attributes and some primary values are omitted.
   */
  primaryValues: PrimaryValue[];
  /**
   * The new primary values for the record. Required and must include values for all primary
   * attributes. The combination must be unique within the table.
   */
  newPrimaryValues: PrimaryValue[];
  lockVersion: DataTableLockVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesValuesUpdatePrimaryRequestSchema: Schema<DataTablesValuesUpdatePrimaryRequest> =
  s.object<DataTablesValuesUpdatePrimaryRequest>(
    {
      primaryValues: s.array(s.lazy(() => primaryValueSchema)),
      newPrimaryValues: s.array(s.lazy(() => primaryValueSchema)),
      lockVersion: dataTableLockVersionSchema,
      _keysMap: {
        primaryValues: "PrimaryValues",
        newPrimaryValues: "NewPrimaryValues",
        lockVersion: "LockVersion",
      },
    },
    { additionalProperties: s.json() },
  );
