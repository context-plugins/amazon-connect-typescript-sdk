import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  visibilityWorkspacesVisibilityRequestSchema,
  type VisibilityWorkspacesVisibilityRequest,
} from "./visibility-workspaces-visibility-request.js";

export type WorkspacesVisibilityRequest = {
  /**
   * The visibility setting for the workspace. Valid values are: ALL (available to all users),
   * ASSIGNED (available only to assigned users and routing profiles), and NONE (not visible to any
   * users).
   */
  visibility: VisibilityWorkspacesVisibilityRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesVisibilityRequestSchema: Schema<WorkspacesVisibilityRequest> =
  s.object<WorkspacesVisibilityRequest>(
    {
      visibility: visibilityWorkspacesVisibilityRequestSchema,
      _keysMap: {
        visibility: "Visibility",
      },
    },
    { additionalProperties: s.json() },
  );
