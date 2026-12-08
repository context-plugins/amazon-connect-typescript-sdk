import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the reference. DATE must be of type Epoch timestamp. */
export const TypeReference = {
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
export type TypeReference = (typeof TypeReference)[keyof typeof TypeReference] | (string & {});

export const typeReferenceSchema: EnumSchema<TypeReference> = s.enumOf<TypeReference>(TypeReference);
