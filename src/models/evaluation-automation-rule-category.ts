import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionSchema, type Condition } from "./condition.js";
import {
  evaluationTranscriptPointOfInterestSchema,
  type EvaluationTranscriptPointOfInterest,
} from "./evaluation-transcript-point-of-interest.js";

export type EvaluationAutomationRuleCategory = {
  /** A category label. */
  category: string;
  /** An automation condition for a Contact Lens category. */
  condition: Condition;
  /** A point of interest in a contact transcript that indicates match of condition. */
  pointsOfInterest?: EvaluationTranscriptPointOfInterest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationAutomationRuleCategorySchema: Schema<EvaluationAutomationRuleCategory> =
  s.object<EvaluationAutomationRuleCategory>(
    {
      category: s.string(),
      condition: conditionSchema,
      pointsOfInterest: s.optional(s.array(s.lazy(() => evaluationTranscriptPointOfInterestSchema))),
      _keysMap: {
        category: "Category",
        condition: "Condition",
        pointsOfInterest: "PointsOfInterest",
      },
    },
    { additionalProperties: s.json() },
  );
