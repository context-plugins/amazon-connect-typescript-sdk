import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The use case for the file. Only ATTACHMENTS are supported. */
export const FileUseCaseTypeAttachedFilesRequest = {
  ContactAnalysis: "CONTACT_ANALYSIS",
  EmailMessage: "EMAIL_MESSAGE",
  EmailMessagePlainText: "EMAIL_MESSAGE_PLAIN_TEXT",
  EmailMessageRedacted: "EMAIL_MESSAGE_REDACTED",
  EmailMessagePlainTextRedacted: "EMAIL_MESSAGE_PLAIN_TEXT_REDACTED",
  Attachment: "ATTACHMENT",
  VoiceRecording: "VOICE_RECORDING",
} as const;
export type FileUseCaseTypeAttachedFilesRequest =
  | (typeof FileUseCaseTypeAttachedFilesRequest)[keyof typeof FileUseCaseTypeAttachedFilesRequest]
  | (string & {});

export const fileUseCaseTypeAttachedFilesRequestSchema: EnumSchema<FileUseCaseTypeAttachedFilesRequest> =
  s.enumOf<FileUseCaseTypeAttachedFilesRequest>(FileUseCaseTypeAttachedFilesRequest);
