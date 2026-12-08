import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LanguageConfiguration = {
  /** The language locale setting for conversational analytics. */
  languageLocale?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const languageConfigurationSchema: Schema<LanguageConfiguration> = s.object<LanguageConfiguration>(
  {
    languageLocale: s.optional(s.string()),
    _keysMap: {
      languageLocale: "LanguageLocale",
    },
  },
  { additionalProperties: s.json() },
);
