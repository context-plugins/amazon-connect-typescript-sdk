import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hoursOfOperationConfigSchema, type HoursOfOperationConfig } from "./hours-of-operation-config.js";
import {
  hoursOfOperationsIdentifierSchema,
  type HoursOfOperationsIdentifier,
} from "./hours-of-operations-identifier.js";

export type HoursOfOperation = {
  /** The identifier for the hours of operation. */
  hoursOfOperationId?: string;
  /** The Amazon Resource Name (ARN) for the hours of operation. */
  hoursOfOperationArn?: string;
  /** The name for the hours of operation. */
  name?: string;
  /** The description for the hours of operation. */
  description?: string;
  /** The time zone for the hours of operation. */
  timeZone?: string;
  /** Configuration information for the hours of operation. */
  config?: HoursOfOperationConfig[];
  /** Information about parent hours of operations. */
  parentHoursOfOperations?: HoursOfOperationsIdentifier[];
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationSchema: Schema<HoursOfOperation> = s.object<HoursOfOperation>(
  {
    hoursOfOperationId: s.optional(s.string()),
    hoursOfOperationArn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    timeZone: s.optional(s.string()),
    config: s.optional(s.array(s.lazy(() => hoursOfOperationConfigSchema))),
    parentHoursOfOperations: s.optional(s.array(s.lazy(() => hoursOfOperationsIdentifierSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      hoursOfOperationId: "HoursOfOperationId",
      hoursOfOperationArn: "HoursOfOperationArn",
      name: "Name",
      description: "Description",
      timeZone: "TimeZone",
      config: "Config",
      parentHoursOfOperations: "ParentHoursOfOperations",
      tags: "Tags",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
