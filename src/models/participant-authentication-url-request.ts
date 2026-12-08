import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantAuthenticationUrlRequest = {
  /** The sessionId provided in the authenticationInitiated event. */
  sessionId: string;
  /** The URL where the customer will be redirected after Amazon Cognito authorizes the user. */
  redirectUri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantAuthenticationUrlRequestSchema: Schema<ParticipantAuthenticationUrlRequest> =
  s.object<ParticipantAuthenticationUrlRequest>(
    {
      sessionId: s.string(),
      redirectUri: s.string(),
      _keysMap: {
        sessionId: "SessionId",
        redirectUri: "RedirectUri",
      },
    },
    { additionalProperties: s.json() },
  );
