import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostAcceptTimeoutConfig = {
  /** Duration in seconds for the countdown timer after the agent accepted the contact. */
  durationInSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postAcceptTimeoutConfigSchema: Schema<PostAcceptTimeoutConfig> =
  s.object<PostAcceptTimeoutConfig>(
    {
      durationInSeconds: s.int(),
      _keysMap: {
        durationInSeconds: "DurationInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
