import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReferenceType = {
  Url: "URL",
  Attachment: "ATTACHMENT",
  ContactAnalysis: "CONTACT_ANALYSIS",
  Number: "NUMBER",
  String: "STRING",
  Date: "DATE",
  Email: "EMAIL",
  EmailMessage: "EMAIL_MESSAGE",
  EmailMessagePlainText: "EMAIL_MESSAGE_PLAIN_TEXT",
  EmailMessagePlainTextRedacted: "EMAIL_MESSAGE_PLAIN_TEXT_REDACTED",
  EmailMessageRedacted: "EMAIL_MESSAGE_REDACTED",
} as const;
export type ReferenceType = (typeof ReferenceType)[keyof typeof ReferenceType] | (string & {});

export const referenceTypeSchema: EnumSchema<ReferenceType> = s.enumOf<ReferenceType>(ReferenceType);
