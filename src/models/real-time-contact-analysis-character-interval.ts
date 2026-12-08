import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RealTimeContactAnalysisCharacterInterval = {
  /** The beginning of the character interval. */
  beginOffsetChar: number;
  /** The end of the character interval. */
  endOffsetChar: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisCharacterIntervalSchema: Schema<RealTimeContactAnalysisCharacterInterval> =
  s.object<RealTimeContactAnalysisCharacterInterval>(
    {
      beginOffsetChar: s.int(),
      endOffsetChar: s.int(),
      _keysMap: {
        beginOffsetChar: "BeginOffsetChar",
        endOffsetChar: "EndOffsetChar",
      },
    },
    { additionalProperties: s.json() },
  );
