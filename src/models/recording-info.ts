import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaStreamTypeSchema, type MediaStreamType } from "./media-stream-type.js";
import {
  participantTypeRecordingInfoSchema,
  type ParticipantTypeRecordingInfo,
} from "./participant-type-recording-info.js";
import { statusRecordingInfoSchema, type StatusRecordingInfo } from "./status-recording-info.js";
import { storageTypeSchema, type StorageType } from "./storage-type.js";

export type RecordingInfo = {
  /** Where the recording/transcript is stored. */
  storageType?: StorageType;
  /** The location, in Amazon S3, for the recording/transcript. */
  location?: string;
  /** Information about the media stream used during the conversation. */
  mediaStreamType?: MediaStreamType;
  /**
   * Information about the conversation participant, whether they are an agent or contact. The
   * participant types are as follows: All Manager Agent Customer Thirdparty Supervisor
   */
  participantType?: ParticipantTypeRecordingInfo;
  /**
   * The number that identifies the Kinesis Video Streams fragment where the customer audio stream
   * started.
   */
  fragmentStartNumber?: string;
  /**
   * The number that identifies the Kinesis Video Streams fragment where the customer audio stream
   * stopped.
   */
  fragmentStopNumber?: string;
  /** When the conversation of the last leg of the recording started in UTC time. */
  startTimestamp?: Date;
  /** When the conversation of the last leg of recording stopped in UTC time. */
  stopTimestamp?: Date;
  /** The status of the recording/transcript. */
  status?: StatusRecordingInfo;
  /** If the recording/transcript was deleted, this is the reason entered for the deletion. */
  deletionReason?: string;
  /**
   * The location, in Amazon S3, for the unprocessed transcript if any media processing was
   * performed.
   */
  unprocessedTranscriptLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordingInfoSchema: Schema<RecordingInfo> = s.object<RecordingInfo>(
  {
    storageType: s.optional(s.lazy(() => storageTypeSchema)),
    location: s.optional(s.string()),
    mediaStreamType: s.optional(s.lazy(() => mediaStreamTypeSchema)),
    participantType: s.optional(s.lazy(() => participantTypeRecordingInfoSchema)),
    fragmentStartNumber: s.optional(s.string()),
    fragmentStopNumber: s.optional(s.string()),
    startTimestamp: s.optional(s.dateTime()),
    stopTimestamp: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusRecordingInfoSchema)),
    deletionReason: s.optional(s.string()),
    unprocessedTranscriptLocation: s.optional(s.string()),
    _keysMap: {
      storageType: "StorageType",
      location: "Location",
      mediaStreamType: "MediaStreamType",
      participantType: "ParticipantType",
      fragmentStartNumber: "FragmentStartNumber",
      fragmentStopNumber: "FragmentStopNumber",
      startTimestamp: "StartTimestamp",
      stopTimestamp: "StopTimestamp",
      status: "Status",
      deletionReason: "DeletionReason",
      unprocessedTranscriptLocation: "UnprocessedTranscriptLocation",
    },
  },
  { additionalProperties: s.json() },
);
