import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceSearchSummarySchema, type WorkspaceSearchSummary } from "./workspace-search-summary.js";

export type SearchWorkspacesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** A list of workspaces that match the search criteria. */
  workspaces?: WorkspaceSearchSummary[];
  /** The approximate total number of workspaces that match the search criteria. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchWorkspacesResponseSchema: Schema<SearchWorkspacesResponse> =
  s.object<SearchWorkspacesResponse>(
    {
      nextToken: s.optional(s.string()),
      workspaces: s.optional(s.array(s.lazy(() => workspaceSearchSummarySchema))),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        workspaces: "Workspaces",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
