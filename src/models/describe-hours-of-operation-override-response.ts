import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hoursOfOperationOverrideSchema,
  type HoursOfOperationOverride,
} from "./hours-of-operation-override.js";

export type DescribeHoursOfOperationOverrideResponse = {
  hoursOfOperationOverride?: HoursOfOperationOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHoursOfOperationOverrideResponseSchema: Schema<DescribeHoursOfOperationOverrideResponse> =
  s.object<DescribeHoursOfOperationOverrideResponse>(
    {
      hoursOfOperationOverride: s.optional(s.lazy(() => hoursOfOperationOverrideSchema)),
      _keysMap: {
        hoursOfOperationOverride: "HoursOfOperationOverride",
      },
    },
    { additionalProperties: s.json() },
  );
