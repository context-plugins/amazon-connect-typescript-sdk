import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetUploadJobPathResponse = {
  /** The pre-signed S3 URL for uploading the CSV file associated with the upload job. */
  url: string;
  /**
   * The plaintext data key used to encrypt the upload file. To persist to the pre-signed url, use
   * the client token and MD5 client token as header. The required headers are as follows:
   * x-amz-server-side-encryption-customer-key: Client Token
   * x-amz-server-side-encryption-customer-key-MD5: MD5 Client Token
   * x-amz-server-side-encryption-customer-algorithm: AES256
   */
  clientToken?: string;
  /** The expiry timestamp for the pre-signed URL, after which the URL will no longer be valid. */
  validUntil?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUploadJobPathResponseSchema: Schema<GetUploadJobPathResponse> =
  s.object<GetUploadJobPathResponse>(
    {
      url: s.string(),
      clientToken: s.optional(s.string()),
      validUntil: s.optional(s.dateTime()),
      _keysMap: {
        url: "Url",
        clientToken: "ClientToken",
        validUntil: "ValidUntil",
      },
    },
    { additionalProperties: s.json() },
  );
