import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EncryptionConfig = {
  /** The type of encryption. @default "KMS" */
  encryptionType?: "KMS";
  /**
   * The full ARN of the encryption key. Be sure to provide the full ARN of the encryption key, not
   * just the ID. Connect Customer supports only KMS keys with the default key spec of
   * SYMMETRIC_DEFAULT .
   */
  keyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigSchema: Schema<EncryptionConfig> = s.object<EncryptionConfig>(
  {
    encryptionType: s.defaulted(s.literal("KMS"), "KMS"),
    keyId: s.string(),
    _keysMap: {
      encryptionType: "EncryptionType",
      keyId: "KeyId",
    },
  },
  { additionalProperties: s.json() },
);
