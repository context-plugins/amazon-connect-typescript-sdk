import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactStateSchema, type ContactState } from "./contact-state.js";

export type ContactFilter = {
  /** A list of up to 9 contact states. */
  contactStates?: ContactState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFilterSchema: Schema<ContactFilter> = s.object<ContactFilter>(
  {
    contactStates: s.optional(s.array(s.lazy(() => contactStateSchema))),
    _keysMap: {
      contactStates: "ContactStates",
    },
  },
  { additionalProperties: s.json() },
);
