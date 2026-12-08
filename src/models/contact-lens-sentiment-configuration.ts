import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactLensSentimentConfiguration = {
  /**
   * Specifies whether sentiment analysis is enabled for the contact. The default value is Disable.
   * Valid values: Enable – Sentiment analysis is performed on the contact. Disable – Sentiment
   * analysis is not performed on the contact.
   */
  behavior?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactLensSentimentConfigurationSchema: Schema<ContactLensSentimentConfiguration> =
  s.object<ContactLensSentimentConfiguration>(
    {
      behavior: s.optional(s.string()),
      _keysMap: {
        behavior: "Behavior",
      },
    },
    { additionalProperties: s.json() },
  );
