import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hoursOfOperationConfigSchema, type HoursOfOperationConfig } from "./hours-of-operation-config.js";

export type HoursOfOperationsRequestUpdateHoursOfOperation = {
  /** The name of the hours of operation. */
  name?: string;
  /** The description of the hours of operation. */
  description?: string;
  /** The time zone of the hours of operation. */
  timeZone?: string;
  /** Configuration information of the hours of operation. */
  config?: HoursOfOperationConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationsRequestUpdateHoursOfOperationSchema: Schema<HoursOfOperationsRequestUpdateHoursOfOperation> =
  s.object<HoursOfOperationsRequestUpdateHoursOfOperation>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      timeZone: s.optional(s.string()),
      config: s.optional(s.array(s.lazy(() => hoursOfOperationConfigSchema))),
      _keysMap: {
        name: "Name",
        description: "Description",
        timeZone: "TimeZone",
        config: "Config",
      },
    },
    { additionalProperties: s.json() },
  );
