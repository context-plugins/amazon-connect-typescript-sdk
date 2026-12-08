import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  participantTimerConfigurationSchema,
  type ParticipantTimerConfiguration,
} from "./participant-timer-configuration.js";

export type ChatParticipantRoleConfig = {
  /**
   * A list of participant timers. You can specify any unique combination of role and timer type.
   * Duplicate entries error out the request with a 400.
   */
  participantTimerConfigList: ParticipantTimerConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatParticipantRoleConfigSchema: Schema<ChatParticipantRoleConfig> =
  s.object<ChatParticipantRoleConfig>(
    {
      participantTimerConfigList: s.array(s.lazy(() => participantTimerConfigurationSchema)),
      _keysMap: {
        participantTimerConfigList: "ParticipantTimerConfigList",
      },
    },
    { additionalProperties: s.json() },
  );
