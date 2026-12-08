import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AttachmentScopeVariantRcslei = {
  Email: "EMAIL",
  Chat: "CHAT",
  Case: "CASE",
  Task: "TASK",
} as const;
export type AttachmentScopeVariantRcslei =
  | (typeof AttachmentScopeVariantRcslei)[keyof typeof AttachmentScopeVariantRcslei]
  | (string & {});

export const attachmentScopeVariantRcsleiSchema: EnumSchema<AttachmentScopeVariantRcslei> =
  s.enumOf<AttachmentScopeVariantRcslei>(AttachmentScopeVariantRcslei);
