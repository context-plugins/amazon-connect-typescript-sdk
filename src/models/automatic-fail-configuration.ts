import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutomaticFailConfiguration = {
  /** The referenceId of the target section for auto failure. */
  targetSection?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automaticFailConfigurationSchema: Schema<AutomaticFailConfiguration> =
  s.object<AutomaticFailConfiguration>(
    {
      targetSection: s.optional(s.string()),
      _keysMap: {
        targetSection: "TargetSection",
      },
    },
    { additionalProperties: s.json() },
  );
