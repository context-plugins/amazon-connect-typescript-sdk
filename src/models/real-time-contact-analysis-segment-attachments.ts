import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantRoleSystemSchema, type ParticipantRoleSystem } from "./participant-role-system.js";
import {
  realTimeContactAnalysisAttachmentSchema,
  type RealTimeContactAnalysisAttachment,
} from "./real-time-contact-analysis-attachment.js";
import {
  realTimeContactAnalysisTimeDataSchema,
  type RealTimeContactAnalysisTimeData,
} from "./real-time-contact-analysis-time-data.js";

export type RealTimeContactAnalysisSegmentAttachments = {
  /** The identifier of the segment. */
  id: string;
  /** The identifier of the participant. */
  participantId: string;
  /** The role of the participant. For example, is it a customer, agent, or system. */
  participantRole: ParticipantRoleSystem;
  /** The display name of the participant. Can be redacted. */
  displayName?: string;
  /** List of objects describing an individual attachment. */
  attachments: RealTimeContactAnalysisAttachment[];
  /** Exactly one member is set. */
  time: RealTimeContactAnalysisTimeData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisSegmentAttachmentsSchema: Schema<RealTimeContactAnalysisSegmentAttachments> =
  s.object<RealTimeContactAnalysisSegmentAttachments>(
    {
      id: s.string(),
      participantId: s.string(),
      participantRole: participantRoleSystemSchema,
      displayName: s.optional(s.string()),
      attachments: s.array(s.lazy(() => realTimeContactAnalysisAttachmentSchema)),
      time: realTimeContactAnalysisTimeDataSchema,
      _keysMap: {
        id: "Id",
        participantId: "ParticipantId",
        participantRole: "ParticipantRole",
        displayName: "DisplayName",
        attachments: "Attachments",
        time: "Time",
      },
    },
    { additionalProperties: s.json() },
  );
