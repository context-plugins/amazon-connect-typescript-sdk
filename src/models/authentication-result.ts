import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationSchema,
  type AuthenticationConfiguration,
} from "./authentication-configuration.js";

export type AuthenticationResult = {
  /**
   * The unique identifier for this authentication result. Because there can be multiple
   * authentications for a given session, this field helps to identify if the returned result is
   * from a previous streaming activity or a new result. Note that in absence of any new streaming
   * activity, AcceptanceThreshold changes, or SpeakerId changes, Voice ID always returns cached
   * Authentication Result for this API.
   */
  authenticationResultId?: string;
  /** A timestamp of when audio aggregation started for this authentication result. */
  audioAggregationStartedAt?: Date;
  /** A timestamp of when audio aggregation ended for this authentication result. */
  audioAggregationEndedAt?: Date;
  /**
   * The client-provided identifier for the speaker whose authentication result is produced. Only
   * present if a SpeakerId is provided for the session.
   */
  customerSpeakerId?: string;
  /** The service-generated identifier for the speaker whose authentication result is produced. */
  generatedSpeakerId?: string;
  /**
   * The authentication decision produced by Voice ID, processed against the current session state
   * and streamed audio of the speaker.
   */
  decision?: string;
  /**
   * The authentication score for the speaker whose authentication result is produced. This value is
   * only present if the authentication decision is either ACCEPT or REJECT.
   */
  score?: number;
  configuration?: AuthenticationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationResultSchema: Schema<AuthenticationResult> = s.object<AuthenticationResult>(
  {
    authenticationResultId: s.optional(s.string()),
    audioAggregationStartedAt: s.optional(s.dateTime()),
    audioAggregationEndedAt: s.optional(s.dateTime()),
    customerSpeakerId: s.optional(s.string()),
    generatedSpeakerId: s.optional(s.string()),
    decision: s.optional(s.string()),
    score: s.optional(s.int()),
    configuration: s.optional(s.lazy(() => authenticationConfigurationSchema)),
    _keysMap: {
      authenticationResultId: "AuthenticationResultId",
      audioAggregationStartedAt: "AudioAggregationStartedAt",
      audioAggregationEndedAt: "AudioAggregationEndedAt",
      customerSpeakerId: "CustomerSpeakerId",
      generatedSpeakerId: "GeneratedSpeakerId",
      decision: "Decision",
      score: "Score",
      configuration: "Configuration",
    },
  },
  { additionalProperties: s.json() },
);
