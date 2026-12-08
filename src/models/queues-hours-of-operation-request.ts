import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueuesHoursOfOperationRequest = {
  /** The identifier for the hours of operation. */
  hoursOfOperationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesHoursOfOperationRequestSchema: Schema<QueuesHoursOfOperationRequest> =
  s.object<QueuesHoursOfOperationRequest>(
    {
      hoursOfOperationId: s.string(),
      _keysMap: {
        hoursOfOperationId: "HoursOfOperationId",
      },
    },
    { additionalProperties: s.json() },
  );
