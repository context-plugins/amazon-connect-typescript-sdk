import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hoursOfOperationSchema, type HoursOfOperation } from "./hours-of-operation.js";

export type DescribeHoursOfOperationResponse = {
  hoursOfOperation?: HoursOfOperation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHoursOfOperationResponseSchema: Schema<DescribeHoursOfOperationResponse> =
  s.object<DescribeHoursOfOperationResponse>(
    {
      hoursOfOperation: s.optional(s.lazy(() => hoursOfOperationSchema)),
      _keysMap: {
        hoursOfOperation: "HoursOfOperation",
      },
    },
    { additionalProperties: s.json() },
  );
