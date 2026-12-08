import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type RealTimeContactAnalysisTimeData = {
  /**
   * Time represented in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example,
   * 2019-11-08T02:41:28.172Z.
   */
  absoluteTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisTimeDataSchema: Schema<RealTimeContactAnalysisTimeData> =
  s.object<RealTimeContactAnalysisTimeData>(
    {
      absoluteTime: s.optional(s.dateTime()),
      _keysMap: {
        absoluteTime: "AbsoluteTime",
      },
    },
    { additionalProperties: s.json() },
  );
