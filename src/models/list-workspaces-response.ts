import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceSummarySchema, type WorkspaceSummary } from "./workspace-summary.js";

export type ListWorkspacesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** A summary list of workspaces. */
  workspaceSummaryList: WorkspaceSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkspacesResponseSchema: Schema<ListWorkspacesResponse> = s.object<ListWorkspacesResponse>(
  {
    nextToken: s.optional(s.string()),
    workspaceSummaryList: s.array(s.lazy(() => workspaceSummarySchema)),
    _keysMap: {
      nextToken: "NextToken",
      workspaceSummaryList: "WorkspaceSummaryList",
    },
  },
  { additionalProperties: s.json() },
);
