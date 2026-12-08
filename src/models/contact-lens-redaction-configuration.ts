import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactLensRedactionConfiguration = {
  /**
   * Specifies whether redaction is enabled for sensitive data, such as personal information, in the
   * conversational analytics output. Valid values: Enable – Redaction is applied according to the
   * other values in this object. Disable – Redaction is not applied, and all other values in this
   * object are ignored.
   */
  behavior?: string;
  /**
   * The redaction policy that determines which versions of the transcript are stored. Valid values:
   * None – No redaction is applied. RedactedOnly – Only the redacted transcript is stored.
   * RedactedAndOriginal – Both the redacted and the original transcript are stored.
   */
  policy?: string;
  /** The entity types to redact from the transcript (for example, NAME, EMAIL, ADDRESS). */
  entities?: string[];
  /**
   * How sensitive information is masked in the transcript. Valid values: PII – All redacted
   * entities are replaced with the [PII] string. EntityType – All redacted entities are replaced
   * with the label of the entity. For example, when the EMAIL entity is configured for redaction,
   * emails in the transcript are replaced with the [EMAIL] string.
   */
  maskMode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactLensRedactionConfigurationSchema: Schema<ContactLensRedactionConfiguration> =
  s.object<ContactLensRedactionConfiguration>(
    {
      behavior: s.optional(s.string()),
      policy: s.optional(s.string()),
      entities: s.optional(s.array(s.string())),
      maskMode: s.optional(s.string()),
      _keysMap: {
        behavior: "Behavior",
        policy: "Policy",
        entities: "Entities",
        maskMode: "MaskMode",
      },
    },
    { additionalProperties: s.json() },
  );
