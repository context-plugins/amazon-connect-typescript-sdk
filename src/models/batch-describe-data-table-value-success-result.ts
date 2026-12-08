import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";
import { primaryValueResponseSchema, type PrimaryValueResponse } from "./primary-value-response.js";

export type BatchDescribeDataTableValueSuccessResult = {
  /** The result's record ID. */
  recordId: string;
  /** The result's attribute ID. */
  attributeId: string;
  /** The result's primary values. */
  primaryValues: PrimaryValueResponse[];
  /** The result's attribute name. */
  attributeName: string;
  /** The result's value. */
  value?: string;
  lockVersion: DataTableLockVersion;
  /** The result's last modified time. */
  lastModifiedTime?: Date;
  /** The result's last modified region. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDescribeDataTableValueSuccessResultSchema: Schema<BatchDescribeDataTableValueSuccessResult> =
  s.object<BatchDescribeDataTableValueSuccessResult>(
    {
      recordId: s.string(),
      attributeId: s.string(),
      primaryValues: s.array(s.lazy(() => primaryValueResponseSchema)),
      attributeName: s.string(),
      value: s.optional(s.string()),
      lockVersion: dataTableLockVersionSchema,
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        recordId: "RecordId",
        attributeId: "AttributeId",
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
