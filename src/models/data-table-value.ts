import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";
import { primaryValueSchema, type PrimaryValue } from "./primary-value.js";

export type DataTableValue = {
  /** The value's primary values. */
  primaryValues?: PrimaryValue[];
  /** The value's attribute name. */
  attributeName: string;
  /** The value's value. */
  value: string;
  lockVersion?: DataTableLockVersion;
  /** The value's last modified time. */
  lastModifiedTime?: Date;
  /** The value's last modified region. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableValueSchema: Schema<DataTableValue> = s.object<DataTableValue>(
  {
    primaryValues: s.optional(s.array(s.lazy(() => primaryValueSchema))),
    attributeName: s.string(),
    value: s.string(),
    lockVersion: s.optional(s.lazy(() => dataTableLockVersionSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      primaryValues: "PrimaryValues",
      attributeName: "AttributeName",
      value: "Value",
      lockVersion: "LockVersion",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
