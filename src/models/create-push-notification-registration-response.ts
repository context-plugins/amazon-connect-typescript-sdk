import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePushNotificationRegistrationResponse = {
  /** The identifier for the registration. */
  registrationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPushNotificationRegistrationResponseSchema: Schema<CreatePushNotificationRegistrationResponse> =
  s.object<CreatePushNotificationRegistrationResponse>(
    {
      registrationId: s.string(),
      _keysMap: {
        registrationId: "RegistrationId",
      },
    },
    { additionalProperties: s.json() },
  );
