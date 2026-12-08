import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OnDemandConfiguration = {
  /** The start time for data pull from the source as an Unix/epoch string in milliseconds */
  startTime: string;
  /** The end time for data pull from the source as an Unix/epoch string in milliseconds */
  endTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onDemandConfigurationSchema: Schema<OnDemandConfiguration> = s.object<OnDemandConfiguration>(
  {
    startTime: s.string(),
    endTime: s.optional(s.string()),
    _keysMap: {
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
