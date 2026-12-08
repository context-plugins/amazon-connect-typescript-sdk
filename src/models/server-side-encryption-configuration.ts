import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerSideEncryptionConfiguration = {
  /**
   * The identifier of the KMS key to use to encrypt data stored by Voice ID. Voice ID doesn't
   * support asymmetric customer managed keys.
   */
  kmsKeyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverSideEncryptionConfigurationSchema: Schema<ServerSideEncryptionConfiguration> =
  s.object<ServerSideEncryptionConfiguration>(
    {
      kmsKeyId: s.string(),
      _keysMap: {
        kmsKeyId: "KmsKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
