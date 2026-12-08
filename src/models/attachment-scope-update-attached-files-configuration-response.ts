import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of the attachment. */
export const AttachmentScopeUpdateAttachedFilesConfigurationResponse = {
  Email: "EMAIL",
  Chat: "CHAT",
  Case: "CASE",
  Task: "TASK",
} as const;
export type AttachmentScopeUpdateAttachedFilesConfigurationResponse =
  | (typeof AttachmentScopeUpdateAttachedFilesConfigurationResponse)[keyof typeof AttachmentScopeUpdateAttachedFilesConfigurationResponse]
  | (string & {});

export const attachmentScopeUpdateAttachedFilesConfigurationResponseSchema: EnumSchema<AttachmentScopeUpdateAttachedFilesConfigurationResponse> =
  s.enumOf<AttachmentScopeUpdateAttachedFilesConfigurationResponse>(
    AttachmentScopeUpdateAttachedFilesConfigurationResponse,
  );
