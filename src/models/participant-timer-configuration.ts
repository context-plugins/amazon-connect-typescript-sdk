import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantRoleSchema, type ParticipantRole } from "./participant-role.js";
import { participantTimerValueSchema, type ParticipantTimerValue } from "./participant-timer-value.js";
import { timerTypeSchema, type TimerType } from "./timer-type.js";

export type ParticipantTimerConfiguration = {
  /** The role of the participant in the chat conversation. */
  participantRole: ParticipantRole;
  /**
   * The type of timer. IDLE indicates the timer applies for considering a human chat participant as
   * idle. DISCONNECT_NONCUSTOMER indicates the timer applies to automatically disconnecting a chat
   * participant due to idleness.
   */
  timerType: TimerType;
  /** Exactly one member is set. */
  timerValue: ParticipantTimerValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantTimerConfigurationSchema: Schema<ParticipantTimerConfiguration> =
  s.object<ParticipantTimerConfiguration>(
    {
      participantRole: participantRoleSchema,
      timerType: timerTypeSchema,
      timerValue: participantTimerValueSchema,
      _keysMap: {
        participantRole: "ParticipantRole",
        timerType: "TimerType",
        timerValue: "TimerValue",
      },
    },
    { additionalProperties: s.json() },
  );
