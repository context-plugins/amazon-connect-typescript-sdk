import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsSegmentStreamsRequest = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Kinesis data stream to deliver segment membership
   * events to. For example, arn:aws:kinesis:region:account-id:stream/stream-name.
   */
  destinationArn: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that allows Customer Profiles service principal
   * to assume the role for conducting AWS Key Management Service (KMS) and Amazon Kinesis
   * operations. The role must grant the following Amazon Kinesis permissions to deliver segment
   * membership events to the stream: kinesis:PutRecord kinesis:PutRecords kinesis:DescribeStream
   */
  destinationRoleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsSegmentStreamsRequestSchema: Schema<DomainsSegmentStreamsRequest> =
  s.object<DomainsSegmentStreamsRequest>(
    {
      destinationArn: s.string(),
      destinationRoleArn: s.string(),
      _keysMap: {
        destinationArn: "DestinationArn",
        destinationRoleArn: "DestinationRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
