import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QuestionPointsConfiguration = {
  /** The maximum point value. */
  maxPointValue?: number;
  /** The minimum point value. */
  minPointValue?: number;
  /** The flag to mark the question as a bonus question. */
  isBonus?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const questionPointsConfigurationSchema: Schema<QuestionPointsConfiguration> =
  s.object<QuestionPointsConfiguration>(
    {
      maxPointValue: s.optional(s.int()),
      minPointValue: s.optional(s.int()),
      isBonus: s.optional(s.boolean()),
      _keysMap: {
        maxPointValue: "MaxPointValue",
        minPointValue: "MinPointValue",
        isBonus: "IsBonus",
      },
    },
    { additionalProperties: s.json() },
  );
