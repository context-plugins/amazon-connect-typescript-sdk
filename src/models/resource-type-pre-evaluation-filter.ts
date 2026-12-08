import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of resource to filter on. Valid values: CONTACT - Filter on attributes of the contact,
 * such as tags assigned to the contact. CONTACT_EVALUATION - Filter on attributes of the contact
 * evaluation, such as tags assigned to the contact evaluation, for rules triggered on the
 * OnContactEvaluationSubmit event source.
 */
export const ResourceTypePreEvaluationFilter = {
  Contact: "CONTACT",
  ContactEvaluation: "CONTACT_EVALUATION",
} as const;
export type ResourceTypePreEvaluationFilter =
  | (typeof ResourceTypePreEvaluationFilter)[keyof typeof ResourceTypePreEvaluationFilter]
  | (string & {});

export const resourceTypePreEvaluationFilterSchema: EnumSchema<ResourceTypePreEvaluationFilter> =
  s.enumOf<ResourceTypePreEvaluationFilter>(ResourceTypePreEvaluationFilter);
