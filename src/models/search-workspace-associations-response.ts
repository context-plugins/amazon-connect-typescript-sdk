import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workspaceAssociationSearchSummarySchema,
  type WorkspaceAssociationSearchSummary,
} from "./workspace-association-search-summary.js";

export type SearchWorkspaceAssociationsResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** A list of workspace associations that match the search criteria. */
  workspaceAssociations?: WorkspaceAssociationSearchSummary[];
  /** The approximate total number of workspace associations that match the search criteria. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchWorkspaceAssociationsResponseSchema: Schema<SearchWorkspaceAssociationsResponse> =
  s.object<SearchWorkspaceAssociationsResponse>(
    {
      nextToken: s.optional(s.string()),
      workspaceAssociations: s.optional(s.array(s.lazy(() => workspaceAssociationSearchSummarySchema))),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        workspaceAssociations: "WorkspaceAssociations",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
