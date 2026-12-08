import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";
import { primaryValueSchema, type PrimaryValue } from "./primary-value.js";

export type BatchCreateDataTableValueSuccessResult = {
  /** The result's primary values. */
  primaryValues: PrimaryValue[];
  /** The result's attribute name. */
  attributeName: string;
  /** The result's record ID. */
  recordId: string;
  lockVersion: DataTableLockVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateDataTableValueSuccessResultSchema: Schema<BatchCreateDataTableValueSuccessResult> =
  s.object<BatchCreateDataTableValueSuccessResult>(
    {
      primaryValues: s.array(s.lazy(() => primaryValueSchema)),
      attributeName: s.string(),
      recordId: s.string(),
      lockVersion: dataTableLockVersionSchema,
      _keysMap: {
        primaryValues: "PrimaryValues",
        attributeName: "AttributeName",
        recordId: "RecordId",
        lockVersion: "LockVersion",
      },
    },
    { additionalProperties: s.json() },
  );
