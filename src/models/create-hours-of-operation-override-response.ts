import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateHoursOfOperationOverrideResponse = {
  /** The identifier for the hours of operation override. */
  hoursOfOperationOverrideId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createHoursOfOperationOverrideResponseSchema: Schema<CreateHoursOfOperationOverrideResponse> =
  s.object<CreateHoursOfOperationOverrideResponse>(
    {
      hoursOfOperationOverrideId: s.optional(s.string()),
      _keysMap: {
        hoursOfOperationOverrideId: "HoursOfOperationOverrideId",
      },
    },
    { additionalProperties: s.json() },
  );
