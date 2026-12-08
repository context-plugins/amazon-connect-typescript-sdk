import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateParticipantRoleConfigChannelInfoSchema,
  type UpdateParticipantRoleConfigChannelInfo,
} from "./update-participant-role-config-channel-info.js";

export type ContactParticipantRoleConfigRequest = {
  /** Exactly one member is set. */
  channelConfiguration: UpdateParticipantRoleConfigChannelInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactParticipantRoleConfigRequestSchema: Schema<ContactParticipantRoleConfigRequest> =
  s.object<ContactParticipantRoleConfigRequest>(
    {
      channelConfiguration: updateParticipantRoleConfigChannelInfoSchema,
      _keysMap: {
        channelConfiguration: "ChannelConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
