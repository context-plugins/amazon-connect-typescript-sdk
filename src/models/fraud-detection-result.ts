import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fraudDetectionConfigurationSchema,
  type FraudDetectionConfiguration,
} from "./fraud-detection-configuration.js";
import { fraudRiskDetailsSchema, type FraudRiskDetails } from "./fraud-risk-details.js";

export type FraudDetectionResult = {
  /**
   * The unique identifier for this fraud detection result. Given there can be multiple fraud
   * detections for a given session, this field helps in identifying if the returned result is from
   * previous streaming activity or a new result. Note that in the absence of any new streaming
   * activity or risk threshold changes, Voice ID always returns cached Fraud Detection result for
   * this API.
   */
  fraudDetectionResultId?: string;
  /** A timestamp of when audio aggregation started for this fraud detection result. */
  audioAggregationStartedAt?: Date;
  /** A timestamp of when audio aggregation ended for this fraud detection result. */
  audioAggregationEndedAt?: Date;
  configuration?: FraudDetectionConfiguration;
  /**
   * The fraud detection decision produced by Voice ID, processed against the current session state
   * and streamed audio of the speaker.
   */
  decision?: string;
  /**
   * The reason speaker was flagged by the fraud detection system. This is only be populated if
   * fraud detection Decision is HIGH_RISK, and the following possible values: KNOWN_FRAUDSTER and
   * VOICE_SPOOFING.
   */
  reasons?: string[];
  riskDetails?: FraudRiskDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fraudDetectionResultSchema: Schema<FraudDetectionResult> = s.object<FraudDetectionResult>(
  {
    fraudDetectionResultId: s.optional(s.string()),
    audioAggregationStartedAt: s.optional(s.dateTime()),
    audioAggregationEndedAt: s.optional(s.dateTime()),
    configuration: s.optional(s.lazy(() => fraudDetectionConfigurationSchema)),
    decision: s.optional(s.string()),
    reasons: s.optional(s.array(s.string())),
    riskDetails: s.optional(s.lazy(() => fraudRiskDetailsSchema)),
    _keysMap: {
      fraudDetectionResultId: "FraudDetectionResultId",
      audioAggregationStartedAt: "AudioAggregationStartedAt",
      audioAggregationEndedAt: "AudioAggregationEndedAt",
      configuration: "Configuration",
      decision: "Decision",
      reasons: "Reasons",
      riskDetails: "RiskDetails",
    },
  },
  { additionalProperties: s.json() },
);
