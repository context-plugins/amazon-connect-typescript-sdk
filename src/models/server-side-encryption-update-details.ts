import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerSideEncryptionUpdateDetails = {
  /**
   * The previous KMS key ID the domain was encrypted with, before ServerSideEncryptionConfiguration
   * was updated to a new KMS key ID.
   */
  oldKmsKeyId?: string;
  /**
   * Status of the server-side encryption update. During an update, if there is an issue with the
   * domain's current or old KMS key ID, such as an inaccessible or disabled key, then the status is
   * FAILED. In order to resolve this, the key needs to be made accessible, and then an UpdateDomain
   * call with the existing server-side encryption configuration will re-attempt this update
   * process.
   */
  updateStatus?: string;
  /**
   * Message explaining the current UpdateStatus. When the UpdateStatus is FAILED, this message
   * explains the cause of the failure.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverSideEncryptionUpdateDetailsSchema: Schema<ServerSideEncryptionUpdateDetails> =
  s.object<ServerSideEncryptionUpdateDetails>(
    {
      oldKmsKeyId: s.optional(s.string()),
      updateStatus: s.optional(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        oldKmsKeyId: "OldKmsKeyId",
        updateStatus: "UpdateStatus",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
