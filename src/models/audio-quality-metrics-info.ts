import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AudioQualityMetricsInfo = {
  /** Number measuring the estimated quality of the media connection. */
  qualityScore?: number;
  /**
   * List of potential issues causing degradation of quality on a media connection. If the service
   * did not detect any potential quality issues the list is empty. Valid values: HighPacketLoss |
   * HighRoundTripTime | HighJitterBuffer
   */
  potentialQualityIssues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioQualityMetricsInfoSchema: Schema<AudioQualityMetricsInfo> =
  s.object<AudioQualityMetricsInfo>(
    {
      qualityScore: s.optional(s.float64()),
      potentialQualityIssues: s.optional(s.array(s.string())),
      _keysMap: {
        qualityScore: "QualityScore",
        potentialQualityIssues: "PotentialQualityIssues",
      },
    },
    { additionalProperties: s.json() },
  );
