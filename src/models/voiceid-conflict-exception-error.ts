import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VoiceidConflictExceptionError = {
  message?: string;
  /**
   * The type of conflict which caused a ConflictException. Possible types and the corresponding
   * error messages are as follows: DOMAIN_NOT_ACTIVE: The domain is not active.
   * CANNOT_CHANGE_SPEAKER_AFTER_ENROLLMENT: You cannot change the speaker ID after an enrollment
   * has been requested. ENROLLMENT_ALREADY_EXISTS: There is already an enrollment for this session.
   * SPEAKER_NOT_SET: You must set the speaker ID before requesting an enrollment.
   * SPEAKER_OPTED_OUT: You cannot request an enrollment for an opted out speaker.
   * CONCURRENT_CHANGES: The request could not be processed as the resource was modified by
   */
  conflictType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voiceidConflictExceptionErrorSchema: Schema<VoiceidConflictExceptionError> =
  s.object<VoiceidConflictExceptionError>(
    {
      message: s.optional(s.string()),
      conflictType: s.optional(s.string()),
      _keysMap: {
        message: "Message",
        conflictType: "ConflictType",
      },
    },
    { additionalProperties: s.json() },
  );
