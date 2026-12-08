import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { echoReductionSchema, type EchoReduction } from "./echo-reduction.js";

export type AudioFeatures = {
  /** Makes echo reduction available to clients who connect to the meeting. */
  echoReduction?: EchoReduction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioFeaturesSchema: Schema<AudioFeatures> = s.object<AudioFeatures>(
  {
    echoReduction: s.optional(s.lazy(() => echoReductionSchema)),
    _keysMap: {
      echoReduction: "EchoReduction",
    },
  },
  { additionalProperties: s.json() },
);
