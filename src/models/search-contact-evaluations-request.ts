import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationSearchCriteriaSchema,
  type EvaluationSearchCriteria,
} from "./evaluation-search-criteria.js";
import { evaluationSearchFilterSchema, type EvaluationSearchFilter } from "./evaluation-search-filter.js";

export type SearchContactEvaluationsRequest = {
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
  searchCriteria?: EvaluationSearchCriteria;
  searchFilter?: EvaluationSearchFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactEvaluationsRequestSchema: Schema<SearchContactEvaluationsRequest> =
  s.object<SearchContactEvaluationsRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchCriteria: s.optional(s.lazy(() => evaluationSearchCriteriaSchema)),
      searchFilter: s.optional(s.lazy(() => evaluationSearchFilterSchema)),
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
