import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantRoleSystemSchema, type ParticipantRoleSystem } from "./participant-role-system.js";
import {
  realTimeContactAnalysisTimeDataSchema,
  type RealTimeContactAnalysisTimeData,
} from "./real-time-contact-analysis-time-data.js";

export type RealTimeContactAnalysisSegmentEvent = {
  /** The identifier of the contact event. */
  id: string;
  /** The identifier of the participant. */
  participantId?: string;
  /** The role of the participant. For example, is it a customer, agent, or system. */
  participantRole?: ParticipantRoleSystem;
  /** The display name of the participant. Can be redacted. */
  displayName?: string;
  /** Type of the event. For example, application/vnd.amazonaws.connect.event.participant.left. */
  eventType: string;
  /** Exactly one member is set. */
  time: RealTimeContactAnalysisTimeData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisSegmentEventSchema: Schema<RealTimeContactAnalysisSegmentEvent> =
  s.object<RealTimeContactAnalysisSegmentEvent>(
    {
      id: s.string(),
      participantId: s.optional(s.string()),
      participantRole: s.optional(s.lazy(() => participantRoleSystemSchema)),
      displayName: s.optional(s.string()),
      eventType: s.string(),
      time: realTimeContactAnalysisTimeDataSchema,
      _keysMap: {
        id: "Id",
        participantId: "ParticipantId",
        participantRole: "ParticipantRole",
        displayName: "DisplayName",
        eventType: "EventType",
        time: "Time",
      },
    },
    { additionalProperties: s.json() },
  );
