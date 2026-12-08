import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantCancelAuthenticationRequest = {
  /** The sessionId provided in the authenticationInitiated event. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantCancelAuthenticationRequestSchema: Schema<ParticipantCancelAuthenticationRequest> =
  s.object<ParticipantCancelAuthenticationRequest>(
    {
      sessionId: s.string(),
      _keysMap: {
        sessionId: "SessionId",
      },
    },
    { additionalProperties: s.json() },
  );
