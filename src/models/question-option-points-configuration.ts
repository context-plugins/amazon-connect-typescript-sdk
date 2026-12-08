import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QuestionOptionPointsConfiguration = {
  /** The point value assigned to the answer option. */
  pointValue: number;
  /** The flag to mark the option as a bonus option. */
  isBonus?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const questionOptionPointsConfigurationSchema: Schema<QuestionOptionPointsConfiguration> =
  s.object<QuestionOptionPointsConfiguration>(
    {
      pointValue: s.int(),
      isBonus: s.optional(s.boolean()),
      _keysMap: {
        pointValue: "PointValue",
        isBonus: "IsBonus",
      },
    },
    { additionalProperties: s.json() },
  );
