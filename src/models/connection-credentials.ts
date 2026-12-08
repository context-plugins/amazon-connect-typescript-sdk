import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionCredentials = {
  /**
   * The connection token used by the chat participant to call the Connect Customer Participant
   * Service.
   */
  connectionToken?: string;
  /**
   * The expiration of the token. It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For
   * example, 2019-11-08T02:41:28.172Z.
   */
  expiry?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionCredentialsSchema: Schema<ConnectionCredentials> = s.object<ConnectionCredentials>(
  {
    connectionToken: s.optional(s.string()),
    expiry: s.optional(s.string()),
    _keysMap: {
      connectionToken: "ConnectionToken",
      expiry: "Expiry",
    },
  },
  { additionalProperties: s.json() },
);
