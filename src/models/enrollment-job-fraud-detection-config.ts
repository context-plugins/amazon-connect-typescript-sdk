import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnrollmentJobFraudDetectionConfig = {
  /**
   * The action to take when the given speaker is flagged by the fraud detection system. The default
   * value is FAIL, which fails the speaker enrollment. Changing this value to IGNORE results in the
   * speaker being enrolled even if they are flagged by the fraud detection system.
   */
  fraudDetectionAction?: string;
  /**
   * Threshold value for determining whether the speaker is a high risk to be fraudulent. If the
   * detected risk score calculated by Voice ID is greater than or equal to the threshold, the
   * speaker is considered a fraudster.
   */
  riskThreshold?: number;
  /** The identifier of watchlists against which fraud detection is performed. */
  watchlistIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enrollmentJobFraudDetectionConfigSchema: Schema<EnrollmentJobFraudDetectionConfig> =
  s.object<EnrollmentJobFraudDetectionConfig>(
    {
      fraudDetectionAction: s.optional(s.string()),
      riskThreshold: s.optional(s.int()),
      watchlistIds: s.optional(s.array(s.string())),
      _keysMap: {
        fraudDetectionAction: "FraudDetectionAction",
        riskThreshold: "RiskThreshold",
        watchlistIds: "WatchlistIds",
      },
    },
    { additionalProperties: s.json() },
  );
