import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InferenceConfig = {
  /**
   * The minimum provisioned transactions per second (TPS) that the recommender supports. The
   * default value is 1. A high MinProvisionedTPS will increase your cost.
   */
  minProvisionedTps?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inferenceConfigSchema: Schema<InferenceConfig> = s.object<InferenceConfig>(
  {
    minProvisionedTps: s.optional(s.int()),
    _keysMap: {
      minProvisionedTps: "MinProvisionedTPS",
    },
  },
  { additionalProperties: s.json() },
);
