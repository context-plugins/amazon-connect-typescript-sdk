import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Batch = {
  /** Start time of batch to split ingestion. */
  startTime: Date;
  /** End time of batch to split ingestion. */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchSchema: Schema<Batch> = s.object<Batch>(
  {
    startTime: s.dateTime(),
    endTime: s.dateTime(),
    _keysMap: {
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
