import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The visibility setting for the workspace. Valid values are: ALL (available to all users),
 * ASSIGNED (available only to assigned users and routing profiles), and NONE (not visible to any
 * users).
 */
export const VisibilityWorkspacesVisibilityRequest = {
  All: "ALL",
  Assigned: "ASSIGNED",
  None: "NONE",
} as const;
export type VisibilityWorkspacesVisibilityRequest =
  | (typeof VisibilityWorkspacesVisibilityRequest)[keyof typeof VisibilityWorkspacesVisibilityRequest]
  | (string & {});

export const visibilityWorkspacesVisibilityRequestSchema: EnumSchema<VisibilityWorkspacesVisibilityRequest> =
  s.enumOf<VisibilityWorkspacesVisibilityRequest>(VisibilityWorkspacesVisibilityRequest);
