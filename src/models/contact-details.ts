import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactDetails = {
  /** The name of the contact details. */
  name?: string;
  /** Teh description of the contact details. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactDetailsSchema: Schema<ContactDetails> = s.object<ContactDetails>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
