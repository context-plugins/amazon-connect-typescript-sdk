import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataFormatSchema, type DataFormat } from "./data-format.js";

export type DomainsSegmentsSnapshotsRequest = {
  /** The format in which the segment will be exported. */
  dataFormat: DataFormat;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the exported segment. */
  encryptionKey?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that allows Customer Profiles service principal
   * to assume the role for conducting KMS and S3 operations.
   */
  roleArn?: string;
  /**
   * The destination to which the segment will be exported. This field must be provided if the
   * request is not submitted from the Connect Customer Admin Website.
   */
  destinationUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsSegmentsSnapshotsRequestSchema: Schema<DomainsSegmentsSnapshotsRequest> =
  s.object<DomainsSegmentsSnapshotsRequest>(
    {
      dataFormat: dataFormatSchema,
      encryptionKey: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      destinationUri: s.optional(s.string()),
      _keysMap: {
        dataFormat: "DataFormat",
        encryptionKey: "EncryptionKey",
        roleArn: "RoleArn",
        destinationUri: "DestinationUri",
      },
    },
    { additionalProperties: s.json() },
  );
