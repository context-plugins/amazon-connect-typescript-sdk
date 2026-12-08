import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactUpdateParticipantAuthenticationRequest = {
  /**
   * The state query parameter that was provided by Cognito in the redirectUri. This will also match
   * the state parameter provided in the AuthenticationUrl from the GetAuthenticationUrl response.
   */
  state: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** The code query parameter provided by Cognito in the redirectUri. */
  code?: string;
  /** The error query parameter provided by Cognito in the redirectUri. */
  error?: string;
  /** The error_description parameter provided by Cognito in the redirectUri. */
  errorDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactUpdateParticipantAuthenticationRequestSchema: Schema<ContactUpdateParticipantAuthenticationRequest> =
  s.object<ContactUpdateParticipantAuthenticationRequest>(
    {
      state: s.string(),
      instanceId: s.string(),
      code: s.optional(s.string()),
      error: s.optional(s.string()),
      errorDescription: s.optional(s.string()),
      _keysMap: {
        state: "State",
        instanceId: "InstanceId",
        code: "Code",
        error: "Error",
        errorDescription: "ErrorDescription",
      },
    },
    { additionalProperties: s.json() },
  );
