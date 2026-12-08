import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PointOfInterest = {
  /** The beginning offset (in milliseconds) where the match was detected. */
  beginOffsetMillis: number;
  /** The ending offset (in milliseconds) where the match was detected. */
  endOffsetMillis: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pointOfInterestSchema: Schema<PointOfInterest> = s.object<PointOfInterest>(
  {
    beginOffsetMillis: s.int(),
    endOffsetMillis: s.int(),
    _keysMap: {
      beginOffsetMillis: "BeginOffsetMillis",
      endOffsetMillis: "EndOffsetMillis",
    },
  },
  { additionalProperties: s.json() },
);
