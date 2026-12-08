import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VoiceidResourceNotFoundExceptionError = {
  message?: string;
  /**
   * The type of resource which cannot not be found. Possible types are BATCH_JOB,
   * COMPLIANCE_CONSENT, DOMAIN, FRAUDSTER, SESSION and SPEAKER.
   */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voiceidResourceNotFoundExceptionErrorSchema: Schema<VoiceidResourceNotFoundExceptionError> =
  s.object<VoiceidResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
