import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWorkspaceResponse = {
  /** The identifier of the workspace. */
  workspaceId: string;
  /** The Amazon Resource Name (ARN) of the workspace. */
  workspaceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkspaceResponseSchema: Schema<CreateWorkspaceResponse> =
  s.object<CreateWorkspaceResponse>(
    {
      workspaceId: s.string(),
      workspaceArn: s.string(),
      _keysMap: {
        workspaceId: "WorkspaceId",
        workspaceArn: "WorkspaceArn",
      },
    },
    { additionalProperties: s.json() },
  );
