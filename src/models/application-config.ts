import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactHandlingSchema, type ContactHandling } from "./contact-handling.js";

export type ApplicationConfig = {
  contactHandling?: ContactHandling;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationConfigSchema: Schema<ApplicationConfig> = s.object<ApplicationConfig>(
  {
    contactHandling: s.optional(s.lazy(() => contactHandlingSchema)),
    _keysMap: {
      contactHandling: "ContactHandling",
    },
  },
  { additionalProperties: s.json() },
);
