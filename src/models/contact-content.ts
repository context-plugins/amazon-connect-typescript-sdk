import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactContent = {
  /** A unique identifier of a contact in Connect Customer. */
  contactArn: string;
  /** A list of channels to filter on for related items of type Contact. */
  channel: string;
  /** The difference between the InitiationTimestamp and the DisconnectTimestamp of the contact. */
  connectedToSystemTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactContentSchema: Schema<ContactContent> = s.object<ContactContent>(
  {
    contactArn: s.string(),
    channel: s.string(),
    connectedToSystemTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
