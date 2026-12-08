import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The integration type. */
export const IntegrationType = {
  Event: "EVENT",
  VoiceId: "VOICE_ID",
  PinpointApp: "PINPOINT_APP",
  WisdomAssistant: "WISDOM_ASSISTANT",
  WisdomKnowledgeBase: "WISDOM_KNOWLEDGE_BASE",
  WisdomQuickResponses: "WISDOM_QUICK_RESPONSES",
  QMessageTemplates: "Q_MESSAGE_TEMPLATES",
  CasesDomain: "CASES_DOMAIN",
  Application: "APPLICATION",
  FileScanner: "FILE_SCANNER",
  SesIdentity: "SES_IDENTITY",
  AnalyticsConnector: "ANALYTICS_CONNECTOR",
  CallTransferConnector: "CALL_TRANSFER_CONNECTOR",
  CognitoUserPool: "COGNITO_USER_POOL",
  MessageProcessor: "MESSAGE_PROCESSOR",
} as const;
export type IntegrationType = (typeof IntegrationType)[keyof typeof IntegrationType] | (string & {});

export const integrationTypeSchema: EnumSchema<IntegrationType> = s.enumOf<IntegrationType>(IntegrationType);
