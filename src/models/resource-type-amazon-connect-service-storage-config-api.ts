import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A valid resource type. To enable streaming for real-time analysis of contacts, use the following
 * types: For chat contacts, use REAL_TIME_CONTACT_ANALYSIS_CHAT_SEGMENTS. For voice contacts, use
 * REAL_TIME_CONTACT_ANALYSIS_VOICE_SEGMENTS. REAL_TIME_CONTACT_ANALYSIS_SEGMENTS is deprecated, but
 * it is still supported and will apply only to VOICE channel contacts. Use
 * REAL_TIME_CONTACT_ANALYSIS_VOICE_SEGMENTS for voice contacts moving forward. If you have
 * previously associated a stream with REAL_TIME_CONTACT_ANALYSIS_SEGMENTS, no action is needed to
 * update the stream to REAL_TIME_CONTACT_ANALYSIS_VOI
 */
export const ResourceTypeAmazonConnectServiceStorageConfigApi = {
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
export type ResourceTypeAmazonConnectServiceStorageConfigApi =
  | (typeof ResourceTypeAmazonConnectServiceStorageConfigApi)[keyof typeof ResourceTypeAmazonConnectServiceStorageConfigApi]
  | (string & {});

export const resourceTypeAmazonConnectServiceStorageConfigApiSchema: EnumSchema<ResourceTypeAmazonConnectServiceStorageConfigApi> =
  s.enumOf<ResourceTypeAmazonConnectServiceStorageConfigApi>(
    ResourceTypeAmazonConnectServiceStorageConfigApi,
  );
