import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentReferenceSchema, type AttachmentReference } from "./attachment-reference.js";
import {
  contactAnalysisReferenceSchema,
  type ContactAnalysisReference,
} from "./contact-analysis-reference.js";
import { dateReferenceSchema, type DateReference } from "./date-reference.js";
import { emailMessageReferenceSchema, type EmailMessageReference } from "./email-message-reference.js";
import { emailReferenceSchema, type EmailReference } from "./email-reference.js";
import { numberReferenceSchema, type NumberReference } from "./number-reference.js";
import { stringReferenceSchema, type StringReference } from "./string-reference.js";
import { urlReferenceSchema, type UrlReference } from "./url-reference.js";

/** Exactly one member is set. */
export type ReferenceSummary = {
  url?: UrlReference;
  attachment?: AttachmentReference;
  emailMessage?: EmailMessageReference;
  emailMessageRedacted?: EmailMessageReference;
  emailMessagePlainText?: EmailMessageReference;
  emailMessagePlainTextRedacted?: EmailMessageReference;
  string?: StringReference;
  number?: NumberReference;
  date?: DateReference;
  email?: EmailReference;
  contactAnalysis?: ContactAnalysisReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referenceSummarySchema: Schema<ReferenceSummary> = s.object<ReferenceSummary>(
  {
    url: s.optional(s.lazy(() => urlReferenceSchema)),
    attachment: s.optional(s.lazy(() => attachmentReferenceSchema)),
    emailMessage: s.optional(s.lazy(() => emailMessageReferenceSchema)),
    emailMessageRedacted: s.optional(s.lazy(() => emailMessageReferenceSchema)),
    emailMessagePlainText: s.optional(s.lazy(() => emailMessageReferenceSchema)),
    emailMessagePlainTextRedacted: s.optional(s.lazy(() => emailMessageReferenceSchema)),
    string: s.optional(s.lazy(() => stringReferenceSchema)),
    number: s.optional(s.lazy(() => numberReferenceSchema)),
    date: s.optional(s.lazy(() => dateReferenceSchema)),
    email: s.optional(s.lazy(() => emailReferenceSchema)),
    contactAnalysis: s.optional(s.lazy(() => contactAnalysisReferenceSchema)),
    _keysMap: {
      url: "Url",
      attachment: "Attachment",
      emailMessage: "EmailMessage",
      emailMessageRedacted: "EmailMessageRedacted",
      emailMessagePlainText: "EmailMessagePlainText",
      emailMessagePlainTextRedacted: "EmailMessagePlainTextRedacted",
      string: "String",
      number: "Number",
      date: "Date",
      email: "Email",
      contactAnalysis: "ContactAnalysis",
    },
  },
  { additionalProperties: s.json() },
);
