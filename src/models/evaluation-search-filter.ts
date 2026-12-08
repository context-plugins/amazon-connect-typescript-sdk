import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactEvaluationAttributeFilterSchema,
  type ContactEvaluationAttributeFilter,
} from "./contact-evaluation-attribute-filter.js";
import {
  controlPlaneAttributeFilterSchema,
  type ControlPlaneAttributeFilter,
} from "./control-plane-attribute-filter.js";

export type EvaluationSearchFilter = {
  attributeFilter?: ControlPlaneAttributeFilter;
  contactEvaluationAttributeFilter?: ContactEvaluationAttributeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationSearchFilterSchema: Schema<EvaluationSearchFilter> = s.object<EvaluationSearchFilter>(
  {
    attributeFilter: s.optional(s.lazy(() => controlPlaneAttributeFilterSchema)),
    contactEvaluationAttributeFilter: s.optional(s.lazy(() => contactEvaluationAttributeFilterSchema)),
    _keysMap: {
      attributeFilter: "AttributeFilter",
      contactEvaluationAttributeFilter: "ContactEvaluationAttributeFilter",
    },
  },
  { additionalProperties: s.json() },
);
