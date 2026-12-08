import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableLockVersionSchema, type DataTableLockVersion } from "./data-table-lock-version.js";
import { validationSchema, type Validation } from "./validation.js";
import { valueTypeSchema, type ValueType } from "./value-type.js";

export type DataTableAttribute = {
  /** The unique identifier for the attribute within the data table. */
  attributeId?: string;
  /**
   * The human-readable name of the attribute. Must be unique within the data table and conform to
   * Connect naming standards.
   */
  name: string;
  /**
   * The type of value allowed for this attribute. Must be one of TEXT, TEXT_LIST, NUMBER,
   * NUMBER_LIST, or BOOLEAN. Determines how values are validated and processed.
   */
  valueType: ValueType;
  /** An optional description explaining the purpose and usage of this attribute. */
  description?: string;
  /** The unique identifier of the data table that contains this attribute. */
  dataTableId?: string;
  /** The Amazon Resource Name (ARN) of the data table that contains this attribute. */
  dataTableArn?: string;
  /**
   * Boolean indicating whether this attribute is used as a primary key for record identification.
   * Primary attributes must have unique value combinations and cannot contain expressions.
   */
  primary?: boolean;
  /** The version identifier for this attribute, used for versioning and change tracking. */
  version?: string;
  lockVersion?: DataTableLockVersion;
  /** The timestamp when this attribute was last modified. */
  lastModifiedTime?: Date;
  /**
   * The Amazon Web Services Region where this attribute was last modified, used for region
   * replication.
   */
  lastModifiedRegion?: string;
  validation?: Validation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableAttributeSchema: Schema<DataTableAttribute> = s.object<DataTableAttribute>(
  {
    attributeId: s.optional(s.string()),
    name: s.string(),
    valueType: valueTypeSchema,
    description: s.optional(s.string()),
    dataTableId: s.optional(s.string()),
    dataTableArn: s.optional(s.string()),
    primary: s.optional(s.boolean()),
    version: s.optional(s.string()),
    lockVersion: s.optional(s.lazy(() => dataTableLockVersionSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    validation: s.optional(s.lazy(() => validationSchema)),
    _keysMap: {
      attributeId: "AttributeId",
      name: "Name",
      valueType: "ValueType",
      description: "Description",
      dataTableId: "DataTableId",
      dataTableArn: "DataTableArn",
      primary: "Primary",
      version: "Version",
      lockVersion: "LockVersion",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
      validation: "Validation",
    },
  },
  { additionalProperties: s.json() },
);
