import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactPreferenceSchema, type ContactPreference } from "./contact-preference.js";

export type EngagementPreferences = {
  /** A list of phone-related contact preferences */
  phone?: ContactPreference[];
  /** A list of email-related contact preferences */
  email?: ContactPreference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engagementPreferencesSchema: Schema<EngagementPreferences> = s.object<EngagementPreferences>(
  {
    phone: s.optional(s.array(s.lazy(() => contactPreferenceSchema))),
    email: s.optional(s.array(s.lazy(() => contactPreferenceSchema))),
    _keysMap: {
      phone: "Phone",
      email: "Email",
    },
  },
  { additionalProperties: s.json() },
);
