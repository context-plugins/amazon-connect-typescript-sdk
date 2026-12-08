import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FraudDetectionConfiguration = {
  /**
   * Threshold value for determining whether the speaker is a fraudster. If the detected risk score
   * calculated by Voice ID is higher than the threshold, the speaker is considered a fraudster.
   */
  riskThreshold?: number;
  /** The identifier of the watchlist against which fraud detection is performed. */
  watchlistId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fraudDetectionConfigurationSchema: Schema<FraudDetectionConfiguration> =
  s.object<FraudDetectionConfiguration>(
    {
      riskThreshold: s.optional(s.int()),
      watchlistId: s.optional(s.string()),
      _keysMap: {
        riskThreshold: "RiskThreshold",
        watchlistId: "WatchlistId",
      },
    },
    { additionalProperties: s.json() },
  );
