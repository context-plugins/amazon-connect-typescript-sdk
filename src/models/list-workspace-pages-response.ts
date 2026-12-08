import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspacePageSchema, type WorkspacePage } from "./workspace-page.js";

export type ListWorkspacePagesResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** A list of page configurations in the workspace. */
  workspacePageList: WorkspacePage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkspacePagesResponseSchema: Schema<ListWorkspacePagesResponse> =
  s.object<ListWorkspacePagesResponse>(
    {
      nextToken: s.optional(s.string()),
      workspacePageList: s.array(s.lazy(() => workspacePageSchema)),
      _keysMap: {
        nextToken: "NextToken",
        workspacePageList: "WorkspacePageList",
      },
    },
    { additionalProperties: s.json() },
  );
