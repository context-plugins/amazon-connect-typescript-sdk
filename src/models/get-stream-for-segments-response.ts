import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associatedSegmentSchema, type AssociatedSegment } from "./associated-segment.js";
import {
  stateAmazonConnectServiceSegmentStreamsApiSchema,
  type StateAmazonConnectServiceSegmentStreamsApi,
} from "./state-amazon-connect-service-segment-streams-api.js";

export type GetStreamForSegmentsResponse = {
  /** The timestamp of when the stream was associated. */
  associatedAt?: Date;
  /** A list of segments currently associated with the stream and their subscription status. */
  associatedSegments?: AssociatedSegment[];
  /** The unique name of the domain. */
  domainName?: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Kinesis data stream receiving segment membership
   * events.
   */
  destinationArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role used for Amazon Kinesis and AWS Key Management
   * Service (KMS) operations.
   */
  destinationRoleArn?: string;
  /**
   * The operational state of the destination stream. The following are valid values: RUNNING: The
   * stream is associated and healthy. Segment membership events are being published. UNHEALTHY: The
   * stream is associated but events cannot currently be published. See FailureReason for details.
   * STOPPED: The stream is no longer publishing segment membership events.
   */
  state?: StateAmazonConnectServiceSegmentStreamsApi;
  /** The timestamp of when the stream was disassociated. */
  disassociatedAt?: Date;
  /** The reason why the stream is in an unhealthy state, if applicable. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStreamForSegmentsResponseSchema: Schema<GetStreamForSegmentsResponse> =
  s.object<GetStreamForSegmentsResponse>(
    {
      associatedAt: s.optional(s.dateTime()),
      associatedSegments: s.optional(s.array(s.lazy(() => associatedSegmentSchema))),
      domainName: s.optional(s.string()),
      destinationArn: s.optional(s.string()),
      destinationRoleArn: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonConnectServiceSegmentStreamsApiSchema)),
      disassociatedAt: s.optional(s.dateTime()),
      failureReason: s.optional(s.string()),
      _keysMap: {
        associatedAt: "AssociatedAt",
        associatedSegments: "AssociatedSegments",
        domainName: "DomainName",
        destinationArn: "DestinationArn",
        destinationRoleArn: "DestinationRoleArn",
        state: "State",
        disassociatedAt: "DisassociatedAt",
        failureReason: "FailureReason",
      },
    },
    { additionalProperties: s.json() },
  );
