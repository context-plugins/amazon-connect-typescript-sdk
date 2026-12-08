import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateHoursOfOperationResponse = {
  /** The identifier for the hours of operation. */
  hoursOfOperationId?: string;
  /** The Amazon Resource Name (ARN) for the hours of operation. */
  hoursOfOperationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createHoursOfOperationResponseSchema: Schema<CreateHoursOfOperationResponse> =
  s.object<CreateHoursOfOperationResponse>(
    {
      hoursOfOperationId: s.optional(s.string()),
      hoursOfOperationArn: s.optional(s.string()),
      _keysMap: {
        hoursOfOperationId: "HoursOfOperationId",
        hoursOfOperationArn: "HoursOfOperationArn",
      },
    },
    { additionalProperties: s.json() },
  );
