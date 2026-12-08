import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluateSessionRequest = {
  /** The identifier of the domain where the session started. */
  domainId: string;
  /**
   * The session identifier, or name of the session, that you want to evaluate. In Voice ID
   * integration, this is the Contact-Id.
   */
  sessionNameOrId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluateSessionRequestSchema: Schema<EvaluateSessionRequest> = s.object<EvaluateSessionRequest>(
  {
    domainId: s.string(),
    sessionNameOrId: s.string(),
    _keysMap: {
      domainId: "DomainId",
      sessionNameOrId: "SessionNameOrId",
    },
  },
  { additionalProperties: s.json() },
);
