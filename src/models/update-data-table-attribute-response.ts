import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";

export type UpdateDataTableAttributeResponse = {
  /** The trimmed name and identifier for the updated attribute. */
  name: string;
  lockVersion: DataTableLockVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDataTableAttributeResponseSchema: Schema<UpdateDataTableAttributeResponse> =
  s.object<UpdateDataTableAttributeResponse>(
    {
      name: s.string(),
      lockVersion: dataTableLockVersionSchema,
      _keysMap: {
        name: "Name",
        lockVersion: "LockVersion",
      },
    },
    { additionalProperties: s.json() },
  );
