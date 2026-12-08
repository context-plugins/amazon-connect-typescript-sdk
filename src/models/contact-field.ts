import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContactField = {
  CustomerEndpoint: "CUSTOMER_ENDPOINT",
  AdditionalEmailRecipients: "ADDITIONAL_EMAIL_RECIPIENTS",
  EmailSubject: "EMAIL_SUBJECT",
} as const;
export type ContactField = (typeof ContactField)[keyof typeof ContactField] | (string & {});

export const contactFieldSchema: EnumSchema<ContactField> = s.enumOf<ContactField>(ContactField);
