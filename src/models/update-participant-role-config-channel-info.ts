import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chatParticipantRoleConfigSchema,
  type ChatParticipantRoleConfig,
} from "./chat-participant-role-config.js";

/** Exactly one member is set. */
export type UpdateParticipantRoleConfigChannelInfo = {
  chat?: ChatParticipantRoleConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateParticipantRoleConfigChannelInfoSchema: Schema<UpdateParticipantRoleConfigChannelInfo> =
  s.object<UpdateParticipantRoleConfigChannelInfo>(
    {
      chat: s.optional(s.lazy(() => chatParticipantRoleConfigSchema)),
      _keysMap: {
        chat: "Chat",
      },
    },
    { additionalProperties: s.json() },
  );
