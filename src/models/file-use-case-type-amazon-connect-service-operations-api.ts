import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The use case for the file. Only VOICE_RECORDING is supported. */
export const FileUseCaseTypeAmazonConnectServiceOperationsApi = {
  ContactAnalysis: "CONTACT_ANALYSIS",
  EmailMessage: "EMAIL_MESSAGE",
  EmailMessagePlainText: "EMAIL_MESSAGE_PLAIN_TEXT",
  EmailMessageRedacted: "EMAIL_MESSAGE_REDACTED",
  EmailMessagePlainTextRedacted: "EMAIL_MESSAGE_PLAIN_TEXT_REDACTED",
  Attachment: "ATTACHMENT",
  VoiceRecording: "VOICE_RECORDING",
} as const;
export type FileUseCaseTypeAmazonConnectServiceOperationsApi =
  | (typeof FileUseCaseTypeAmazonConnectServiceOperationsApi)[keyof typeof FileUseCaseTypeAmazonConnectServiceOperationsApi]
  | (string & {});

export const fileUseCaseTypeAmazonConnectServiceOperationsApiSchema: EnumSchema<FileUseCaseTypeAmazonConnectServiceOperationsApi> =
  s.enumOf<FileUseCaseTypeAmazonConnectServiceOperationsApi>(
    FileUseCaseTypeAmazonConnectServiceOperationsApi,
  );
