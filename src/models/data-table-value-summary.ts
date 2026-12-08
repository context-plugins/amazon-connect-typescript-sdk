import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";
import { primaryValueResponseSchema, type PrimaryValueResponse } from "./primary-value-response.js";
import {
  valueTypeDataTableValueSummarySchema,
  type ValueTypeDataTableValueSummary,
} from "./value-type-data-table-value-summary.js";

export type DataTableValueSummary = {
  /** The summary's record ID. */
  recordId?: string;
  /** The summary's attribute ID. */
  attributeId?: string;
  /** The summary's primary values. */
  primaryValues: PrimaryValueResponse[];
  /** The summary's attribute name. */
  attributeName: string;
  /** The summary's value type. */
  valueType: ValueTypeDataTableValueSummary;
  /** The summary's value. */
  value: string;
  lockVersion?: DataTableLockVersion;
  /** The summary's last modified time. */
  lastModifiedTime?: Date;
  /** The summary's last modified region. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableValueSummarySchema: Schema<DataTableValueSummary> = s.object<DataTableValueSummary>(
  {
    recordId: s.optional(s.string()),
    attributeId: s.optional(s.string()),
    primaryValues: s.array(s.lazy(() => primaryValueResponseSchema)),
    attributeName: s.string(),
    valueType: valueTypeDataTableValueSummarySchema,
    value: s.string(),
    lockVersion: s.optional(s.lazy(() => dataTableLockVersionSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      recordId: "RecordId",
      attributeId: "AttributeId",
      primaryValues: "PrimaryValues",
      attributeName: "AttributeName",
      valueType: "ValueType",
      value: "Value",
      lockVersion: "LockVersion",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
