import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourceTypeVariantZypxlp = {
  ChatTranscripts: "CHAT_TRANSCRIPTS",
  CallRecordings: "CALL_RECORDINGS",
  ScheduledReports: "SCHEDULED_REPORTS",
  MediaStreams: "MEDIA_STREAMS",
  ContactTraceRecords: "CONTACT_TRACE_RECORDS",
  AgentEvents: "AGENT_EVENTS",
  RealTimeContactAnalysisSegments: "REAL_TIME_CONTACT_ANALYSIS_SEGMENTS",
  Attachments: "ATTACHMENTS",
  ContactEvaluations: "CONTACT_EVALUATIONS",
  ScreenRecordings: "SCREEN_RECORDINGS",
  RealTimeContactAnalysisChatSegments: "REAL_TIME_CONTACT_ANALYSIS_CHAT_SEGMENTS",
  RealTimeContactAnalysisVoiceSegments: "REAL_TIME_CONTACT_ANALYSIS_VOICE_SEGMENTS",
  EmailMessages: "EMAIL_MESSAGES",
} as const;
export type ResourceTypeVariantZypxlp =
  | (typeof ResourceTypeVariantZypxlp)[keyof typeof ResourceTypeVariantZypxlp]
  | (string & {});

export const resourceTypeVariantZypxlpSchema: EnumSchema<ResourceTypeVariantZypxlp> =
  s.enumOf<ResourceTypeVariantZypxlp>(ResourceTypeVariantZypxlp);
