import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantCapabilitiesSchema, type ParticipantCapabilities } from "./participant-capabilities.js";
import {
  participantRoleParticipantDetailsToAddSchema,
  type ParticipantRoleParticipantDetailsToAdd,
} from "./participant-role-participant-details-to-add.js";

export type ParticipantDetailsToAdd = {
  /** The role of the participant being added. */
  participantRole?: ParticipantRoleParticipantDetailsToAdd;
  /** The display name of the participant. */
  displayName?: string;
  participantCapabilities?: ParticipantCapabilities;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantDetailsToAddSchema: Schema<ParticipantDetailsToAdd> =
  s.object<ParticipantDetailsToAdd>(
    {
      participantRole: s.optional(s.lazy(() => participantRoleParticipantDetailsToAddSchema)),
      displayName: s.optional(s.string()),
      participantCapabilities: s.optional(s.lazy(() => participantCapabilitiesSchema)),
      _keysMap: {
        participantRole: "ParticipantRole",
        displayName: "DisplayName",
        participantCapabilities: "ParticipantCapabilities",
      },
    },
    { additionalProperties: s.json() },
  );
