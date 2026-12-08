import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";
import { statusDataTableSchema, type StatusDataTable } from "./status-data-table.js";
import { valueLockLevelSchema, type ValueLockLevel } from "./value-lock-level.js";

export type DataTableAmazonConnectServiceOperationsApi = {
  /**
   * The human-readable name of the data table. Must be unique within the instance and conform to
   * Connect naming standards.
   */
  name: string;
  /** The unique identifier for the data table. Does not include version aliases. */
  id: string;
  /** The Amazon Resource Name (ARN) for the data table. Does not include version aliases. */
  arn: string;
  /**
   * The IANA timezone identifier used when resolving time based dynamic values. Required even if no
   * time slices are specified.
   */
  timeZone: string;
  /** An optional description of the data table's purpose and contents. */
  description?: string;
  /**
   * The data level that concurrent value edits are locked on. One of DATA_TABLE, PRIMARY_VALUE,
   * ATTRIBUTE, VALUE, and NONE. Determines how concurrent edits are handled when multiple users
   * attempt to modify values simultaneously.
   */
  valueLockLevel?: ValueLockLevel;
  lockVersion?: DataTableLockVersion;
  /** A unique identifier and alias for customer managed versions (not $LATEST or $SAVED). */
  version?: string;
  /** A description of the customer managed version. */
  versionDescription?: string;
  /** The current status of the data table. One of PUBLISHED or SAVED. */
  status?: StatusDataTable;
  /** The timestamp when the data table was created. */
  createdTime?: Date;
  /** The timestamp when the data table or any of its properties were last modified. */
  lastModifiedTime: Date;
  /**
   * The Amazon Web Services Region where the data table was last modified, used for region
   * replication.
   */
  lastModifiedRegion?: string;
  /** Key-value pairs for attribute based access control (TBAC or ABAC) and organization. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableAmazonConnectServiceOperationsApiSchema: Schema<DataTableAmazonConnectServiceOperationsApi> =
  s.object<DataTableAmazonConnectServiceOperationsApi>(
    {
      name: s.string(),
      id: s.string(),
      arn: s.string(),
      timeZone: s.string(),
      description: s.optional(s.string()),
      valueLockLevel: s.optional(s.lazy(() => valueLockLevelSchema)),
      lockVersion: s.optional(s.lazy(() => dataTableLockVersionSchema)),
      version: s.optional(s.string()),
      versionDescription: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusDataTableSchema)),
      createdTime: s.optional(s.dateTime()),
      lastModifiedTime: s.dateTime(),
      lastModifiedRegion: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        id: "Id",
        arn: "Arn",
        timeZone: "TimeZone",
        description: "Description",
        valueLockLevel: "ValueLockLevel",
        lockVersion: "LockVersion",
        version: "Version",
        versionDescription: "VersionDescription",
        status: "Status",
        createdTime: "CreatedTime",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
