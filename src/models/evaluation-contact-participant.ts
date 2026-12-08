import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactParticipantRoleSchema, type ContactParticipantRole } from "./contact-participant-role.js";

export type EvaluationContactParticipant = {
  /** The role of the contact participant. */
  contactParticipantRole?: ContactParticipantRole;
  /** The identifier for the contact participant. */
  contactParticipantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationContactParticipantSchema: Schema<EvaluationContactParticipant> =
  s.object<EvaluationContactParticipant>(
    {
      contactParticipantRole: s.optional(s.lazy(() => contactParticipantRoleSchema)),
      contactParticipantId: s.optional(s.string()),
      _keysMap: {
        contactParticipantRole: "ContactParticipantRole",
        contactParticipantId: "ContactParticipantId",
      },
    },
    { additionalProperties: s.json() },
  );
