import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantRoleSystemSchema, type ParticipantRoleSystem } from "./participant-role-system.js";
import {
  realTimeContactAnalysisTimeDataSchema,
  type RealTimeContactAnalysisTimeData,
} from "./real-time-contact-analysis-time-data.js";
import {
  realTimeContactAnalysisTranscriptItemRedactionSchema,
  type RealTimeContactAnalysisTranscriptItemRedaction,
} from "./real-time-contact-analysis-transcript-item-redaction.js";
import { sentimentSchema, type Sentiment } from "./sentiment.js";

export type RealTimeContactAnalysisSegmentTranscript = {
  /** The identifier of the transcript. */
  id: string;
  /** The identifier of the participant. */
  participantId: string;
  /** The role of the participant. For example, is it a customer, agent, or system. */
  participantRole: ParticipantRoleSystem;
  /** The display name of the participant. */
  displayName?: string;
  /** The content of the transcript. Can be redacted. */
  content: string;
  /** The type of content of the item. For example, text/plain. */
  contentType?: string;
  /** Exactly one member is set. */
  time: RealTimeContactAnalysisTimeData;
  redaction?: RealTimeContactAnalysisTranscriptItemRedaction;
  /** The sentiment detected for this piece of transcript. */
  sentiment?: Sentiment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisSegmentTranscriptSchema: Schema<RealTimeContactAnalysisSegmentTranscript> =
  s.object<RealTimeContactAnalysisSegmentTranscript>(
    {
      id: s.string(),
      participantId: s.string(),
      participantRole: participantRoleSystemSchema,
      displayName: s.optional(s.string()),
      content: s.string(),
      contentType: s.optional(s.string()),
      time: realTimeContactAnalysisTimeDataSchema,
      redaction: s.optional(s.lazy(() => realTimeContactAnalysisTranscriptItemRedactionSchema)),
      sentiment: s.optional(s.lazy(() => sentimentSchema)),
      _keysMap: {
        id: "Id",
        participantId: "ParticipantId",
        participantRole: "ParticipantRole",
        displayName: "DisplayName",
        content: "Content",
        contentType: "ContentType",
        time: "Time",
        redaction: "Redaction",
        sentiment: "Sentiment",
      },
    },
    { additionalProperties: s.json() },
  );
