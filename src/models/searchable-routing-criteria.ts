import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchableRoutingCriteriaStepSchema,
  type SearchableRoutingCriteriaStep,
} from "./searchable-routing-criteria-step.js";

export type SearchableRoutingCriteria = {
  /** The list of Routing criteria steps of the contact routing. */
  steps?: SearchableRoutingCriteriaStep[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchableRoutingCriteriaSchema: Schema<SearchableRoutingCriteria> =
  s.object<SearchableRoutingCriteria>(
    {
      steps: s.optional(s.array(s.lazy(() => searchableRoutingCriteriaStepSchema))),
      _keysMap: {
        steps: "Steps",
      },
    },
    { additionalProperties: s.json() },
  );
