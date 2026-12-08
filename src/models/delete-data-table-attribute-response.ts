import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";

export type DeleteDataTableAttributeResponse = {
  lockVersion: DataTableLockVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDataTableAttributeResponseSchema: Schema<DeleteDataTableAttributeResponse> =
  s.object<DeleteDataTableAttributeResponse>(
    {
      lockVersion: dataTableLockVersionSchema,
      _keysMap: {
        lockVersion: "LockVersion",
      },
    },
    { additionalProperties: s.json() },
  );
