import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormSearchCriteriaSchema,
  type EvaluationFormSearchCriteria,
} from "./evaluation-form-search-criteria.js";
import {
  evaluationFormSearchFilterSchema,
  type EvaluationFormSearchFilter,
} from "./evaluation-form-search-filter.js";

export type SearchEvaluationFormsRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  searchCriteria?: EvaluationFormSearchCriteria;
  searchFilter?: EvaluationFormSearchFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchEvaluationFormsRequestSchema: Schema<SearchEvaluationFormsRequest> =
  s.object<SearchEvaluationFormsRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchCriteria: s.optional(s.lazy(() => evaluationFormSearchCriteriaSchema)),
      searchFilter: s.optional(s.lazy(() => evaluationFormSearchFilterSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        searchCriteria: "SearchCriteria",
        searchFilter: "SearchFilter",
      },
    },
    { additionalProperties: s.json() },
  );
