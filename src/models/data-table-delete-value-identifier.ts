import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";
import { primaryValueSchema, type PrimaryValue } from "./primary-value.js";

export type DataTableDeleteValueIdentifier = {
  /** The identifier's primary values. */
  primaryValues?: PrimaryValue[];
  /** The identifier's attribute name. */
  attributeName: string;
  lockVersion: DataTableLockVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableDeleteValueIdentifierSchema: Schema<DataTableDeleteValueIdentifier> =
  s.object<DataTableDeleteValueIdentifier>(
    {
      primaryValues: s.optional(s.array(s.lazy(() => primaryValueSchema))),
      attributeName: s.string(),
      lockVersion: dataTableLockVersionSchema,
      _keysMap: {
        primaryValues: "PrimaryValues",
        attributeName: "AttributeName",
        lockVersion: "LockVersion",
      },
    },
    { additionalProperties: s.json() },
  );
