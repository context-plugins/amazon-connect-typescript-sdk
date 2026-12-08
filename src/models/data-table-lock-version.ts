import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataTableLockVersion = {
  /**
   * The lock version for the data table itself. Used for optimistic locking and table versioning.
   * Changes with each update to the table's metadata or structure.
   */
  dataTable?: string;
  /**
   * The lock version for a specific attribute. When the ValueLockLevel is ATTRIBUTE, this version
   * changes when any value for the attribute changes. For other lock levels, it only changes when
   * the attribute's properties are directly updated.
   */
  attribute?: string;
  /**
   * The lock version for a specific set of primary values (record). This includes the default
   * record even if the table does not have any primary attributes. Used for record-level locking.
   */
  primaryValues?: string;
  /**
   * The lock version for a specific value. Changes each time the individual value is modified. Used
   * for the finest-grained locking control.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableLockVersionSchema: Schema<DataTableLockVersion> = s.object<DataTableLockVersion>(
  {
    dataTable: s.optional(s.string()),
    attribute: s.optional(s.string()),
    primaryValues: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      dataTable: "DataTable",
      attribute: "Attribute",
      primaryValues: "PrimaryValues",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
