import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypePreEvaluationFilterSchema,
  type ResourceTypePreEvaluationFilter,
} from "./resource-type-pre-evaluation-filter.js";

export type PreEvaluationFilter = {
  /**
   * The type of resource to filter on. Valid values: CONTACT - Filter on attributes of the contact,
   * such as tags assigned to the contact. CONTACT_EVALUATION - Filter on attributes of the contact
   * evaluation, such as tags assigned to the contact evaluation, for rules triggered on the
   * OnContactEvaluationSubmit event source.
   */
  resourceType: ResourceTypePreEvaluationFilter;
  /** The type of filter to apply. Valid values: TAG. @default "TAG" */
  filterType?: "TAG";
  /** The key of the attribute to filter on. For tag filters, this is the tag key. */
  filterKey: string;
  /** The value to match against. For tag filters, this is the tag value. */
  filterValue: string;
  /** The comparison operator for the filter condition. Valid values: EQUALS. @default "EQUALS" */
  operator?: "EQUALS";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preEvaluationFilterSchema: Schema<PreEvaluationFilter> = s.object<PreEvaluationFilter>(
  {
    resourceType: resourceTypePreEvaluationFilterSchema,
    filterType: s.defaulted(s.literal("TAG"), "TAG"),
    filterKey: s.string(),
    filterValue: s.string(),
    operator: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    _keysMap: {
      resourceType: "ResourceType",
      filterType: "FilterType",
      filterKey: "FilterKey",
      filterValue: "FilterValue",
      operator: "Operator",
    },
  },
  { additionalProperties: s.json() },
);
