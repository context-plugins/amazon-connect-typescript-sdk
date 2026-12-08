import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataFormatSchema, type DataFormat } from "./data-format.js";
import {
  statusGetSegmentSnapshotResponseSchema,
  type StatusGetSegmentSnapshotResponse,
} from "./status-get-segment-snapshot-response.js";

export type GetSegmentSnapshotResponse = {
  /** The unique identifier of the segment snapshot. */
  snapshotId: string;
  /** The status of the asynchronous job for exporting the segment snapshot. */
  status: StatusGetSegmentSnapshotResponse;
  /** The status message of the asynchronous job for exporting the segment snapshot. */
  statusMessage?: string;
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

export const getSegmentSnapshotResponseSchema: Schema<GetSegmentSnapshotResponse> =
  s.object<GetSegmentSnapshotResponse>(
    {
      snapshotId: s.string(),
      status: statusGetSegmentSnapshotResponseSchema,
      statusMessage: s.optional(s.string()),
      dataFormat: dataFormatSchema,
      encryptionKey: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      destinationUri: s.optional(s.string()),
      _keysMap: {
        snapshotId: "SnapshotId",
        status: "Status",
        statusMessage: "StatusMessage",
        dataFormat: "DataFormat",
        encryptionKey: "EncryptionKey",
        roleArn: "RoleArn",
        destinationUri: "DestinationUri",
      },
    },
    { additionalProperties: s.json() },
  );
