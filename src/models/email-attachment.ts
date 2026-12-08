import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailAttachment = {
  /** A case-sensitive name of the attached file being uploaded. */
  fileName: string;
  /** The pre-signed URLs for the S3 bucket where the email attachment is stored. */
  s3Url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAttachmentSchema: Schema<EmailAttachment> = s.object<EmailAttachment>(
  {
    fileName: s.string(),
    s3Url: s.string(),
    _keysMap: {
      fileName: "FileName",
      s3Url: "S3Url",
    },
  },
  { additionalProperties: s.json() },
);
