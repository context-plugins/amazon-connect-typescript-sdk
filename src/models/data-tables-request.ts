import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  valueLockLevelDataTablesRequestSchema,
  type ValueLockLevelDataTablesRequest,
} from "./value-lock-level-data-tables-request.js";

export type DataTablesRequest = {
  /**
   * The name for the data table. Must conform to Connect human readable string specification and
   * have 1-127 characters. Whitespace must be trimmed first. Must not start with the reserved case
   * insensitive values 'connect:' and 'aws:'. Must be unique for the instance using
   * case-insensitive comparison.
   */
  name: string;
  /**
   * An optional description for the data table. Must conform to Connect human readable string
   * specification and have 0-250 characters. Whitespace must be trimmed first.
   */
  description?: string;
  /**
   * The IANA timezone identifier to use when resolving time based dynamic values. Required even if
   * no time slices are specified.
   */
  timeZone: string;
  /**
   * The data level that concurrent value edits are locked on. One of DATA_TABLE, PRIMARY_VALUE,
   * ATTRIBUTE, VALUE, and NONE. NONE is the default if unspecified. This determines how concurrent
   * edits are handled when multiple users attempt to modify values simultaneously.
   */
  valueLockLevel: ValueLockLevelDataTablesRequest;
  /**
   * The status of the data table. One of PUBLISHED or SAVED. Required parameter that determines the
   * initial state of the table.
   *
   * @default "PUBLISHED"
   */
  status?: "PUBLISHED";
  /**
   * Key value pairs for attribute based access control (TBAC or ABAC). Optional tags to apply to
   * the data table for organization and access control purposes.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTablesRequestSchema: Schema<DataTablesRequest> = s.object<DataTablesRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    timeZone: s.string(),
    valueLockLevel: valueLockLevelDataTablesRequestSchema,
    status: s.defaulted(s.literal("PUBLISHED"), "PUBLISHED"),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      timeZone: "TimeZone",
      valueLockLevel: "ValueLockLevel",
      status: "Status",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
