import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";

export type CreateDataTableResponse = {
  /** The unique identifier for the created data table. Does not include the version alias. */
  id: string;
  /**
   * The Amazon Resource Name (ARN) for the created data table. Does not include the version alias.
   */
  arn: string;
  lockVersion: DataTableLockVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataTableResponseSchema: Schema<CreateDataTableResponse> =
  s.object<CreateDataTableResponse>(
    {
      id: s.string(),
      arn: s.string(),
      lockVersion: dataTableLockVersionSchema,
      _keysMap: {
        id: "Id",
        arn: "Arn",
        lockVersion: "LockVersion",
      },
    },
    { additionalProperties: s.json() },
  );
