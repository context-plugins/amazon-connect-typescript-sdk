import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationResultSchema, type AuthenticationResult } from "./authentication-result.js";
import { fraudDetectionResultSchema, type FraudDetectionResult } from "./fraud-detection-result.js";

export type EvaluateSessionResponse = {
  /** The identifier of the domain that contains the session. */
  domainId?: string;
  /** The service-generated identifier of the session. */
  sessionId?: string;
  /** The client-provided name of the session. */
  sessionName?: string;
  /**
   * The current status of audio streaming for this session. This field is useful to infer next
   * steps when the Authentication or Fraud Detection results are empty or the decision is
   * NOT_ENOUGH_SPEECH. In this situation, if the StreamingStatus is ONGOING/PENDING_CONFIGURATION,
   * it can mean that the client should call the API again later, after Voice ID has enough audio to
   * produce a result. If the decision remains NOT_ENOUGH_SPEECH even after StreamingStatus is
   * ENDED, it means that the previously streamed session did not have enough speech to perform
   * evaluation, and a new streaming session is needed t
   */
  streamingStatus?: string;
  authenticationResult?: AuthenticationResult;
  fraudDetectionResult?: FraudDetectionResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluateSessionResponseSchema: Schema<EvaluateSessionResponse> =
  s.object<EvaluateSessionResponse>(
    {
      domainId: s.optional(s.string()),
      sessionId: s.optional(s.string()),
      sessionName: s.optional(s.string()),
      streamingStatus: s.optional(s.string()),
      authenticationResult: s.optional(s.lazy(() => authenticationResultSchema)),
      fraudDetectionResult: s.optional(s.lazy(() => fraudDetectionResultSchema)),
      _keysMap: {
        domainId: "DomainId",
        sessionId: "SessionId",
        sessionName: "SessionName",
        streamingStatus: "StreamingStatus",
        authenticationResult: "AuthenticationResult",
        fraudDetectionResult: "FraudDetectionResult",
      },
    },
    { additionalProperties: s.json() },
  );
