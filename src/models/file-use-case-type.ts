import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The use case for the file. */
export const FileUseCaseType = {
  ContactAnalysis: "CONTACT_ANALYSIS",
  EmailMessage: "EMAIL_MESSAGE",
  EmailMessagePlainText: "EMAIL_MESSAGE_PLAIN_TEXT",
  EmailMessageRedacted: "EMAIL_MESSAGE_REDACTED",
  EmailMessagePlainTextRedacted: "EMAIL_MESSAGE_PLAIN_TEXT_REDACTED",
  Attachment: "ATTACHMENT",
  VoiceRecording: "VOICE_RECORDING",
} as const;
export type FileUseCaseType = (typeof FileUseCaseType)[keyof typeof FileUseCaseType] | (string & {});

export const fileUseCaseTypeSchema: EnumSchema<FileUseCaseType> = s.enumOf<FileUseCaseType>(FileUseCaseType);
