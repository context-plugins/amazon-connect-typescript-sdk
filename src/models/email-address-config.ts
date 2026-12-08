import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailAddressConfig = {
  /**
   * The identifier of the email address that should be associated with the queue. This email
   * address must already exist in the Connect Customer instance and will be used to route incoming
   * email contacts to the specified queue.
   */
  emailAddressId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAddressConfigSchema: Schema<EmailAddressConfig> = s.object<EmailAddressConfig>(
  {
    emailAddressId: s.string(),
    _keysMap: {
      emailAddressId: "EmailAddressId",
    },
  },
  { additionalProperties: s.json() },
);
