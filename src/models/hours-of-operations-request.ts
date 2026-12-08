import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hoursOfOperationConfigSchema, type HoursOfOperationConfig } from "./hours-of-operation-config.js";
import {
  parentHoursOfOperationConfigSchema,
  type ParentHoursOfOperationConfig,
} from "./parent-hours-of-operation-config.js";

export type HoursOfOperationsRequest = {
  /** The name of the hours of operation. */
  name: string;
  /** The description of the hours of operation. */
  description?: string;
  /** The time zone of the hours of operation. */
  timeZone: string;
  /** Configuration information for the hours of operation: day, start time, and end time. */
  config: HoursOfOperationConfig[];
  /**
   * Configuration for parent hours of operations. Eg: ResourceArn. For more information about
   * parent hours of operations, see Link overrides from different hours of operation in the
   * Administrator Guide.
   */
  parentHoursOfOperationConfigs?: ParentHoursOfOperationConfig[];
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationsRequestSchema: Schema<HoursOfOperationsRequest> =
  s.object<HoursOfOperationsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      timeZone: s.string(),
      config: s.array(s.lazy(() => hoursOfOperationConfigSchema)),
      parentHoursOfOperationConfigs: s.optional(s.array(s.lazy(() => parentHoursOfOperationConfigSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        description: "Description",
        timeZone: "TimeZone",
        config: "Config",
        parentHoursOfOperationConfigs: "ParentHoursOfOperationConfigs",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
