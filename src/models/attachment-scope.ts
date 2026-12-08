import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of the attachment. Valid values are EMAIL, CHAT, CASE, and TASK. */
export const AttachmentScope = {
  Email: "EMAIL",
  Chat: "CHAT",
  Case: "CASE",
  Task: "TASK",
} as const;
export type AttachmentScope = (typeof AttachmentScope)[keyof typeof AttachmentScope] | (string & {});

export const attachmentScopeSchema: EnumSchema<AttachmentScope> = s.enumOf<AttachmentScope>(AttachmentScope);
