import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseModeSchema, type ResponseMode } from "./response-mode.js";

export type ParticipantConfiguration = {
  /** The mode in which responses should be sent to the participant. */
  responseMode?: ResponseMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantConfigurationSchema: Schema<ParticipantConfiguration> =
  s.object<ParticipantConfiguration>(
    {
      responseMode: s.optional(s.lazy(() => responseModeSchema)),
      _keysMap: {
        responseMode: "ResponseMode",
      },
    },
    { additionalProperties: s.json() },
  );
