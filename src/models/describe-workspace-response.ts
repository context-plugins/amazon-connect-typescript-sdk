import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceSchema, type Workspace } from "./workspace.js";

export type DescribeWorkspaceResponse = {
  workspace: Workspace;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWorkspaceResponseSchema: Schema<DescribeWorkspaceResponse> =
  s.object<DescribeWorkspaceResponse>(
    {
      workspace: workspaceSchema,
      _keysMap: {
        workspace: "Workspace",
      },
    },
    { additionalProperties: s.json() },
  );
