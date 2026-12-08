import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Controls who can access the workspace. Valid values are: ALL (all users), ASSIGNED (only assigned
 * users and routing profiles), and NONE (not visible).
 */
export const VisibilityAmazonConnectServiceWorkspacesApi = {
  All: "ALL",
  Assigned: "ASSIGNED",
  None: "NONE",
} as const;
export type VisibilityAmazonConnectServiceWorkspacesApi =
  | (typeof VisibilityAmazonConnectServiceWorkspacesApi)[keyof typeof VisibilityAmazonConnectServiceWorkspacesApi]
  | (string & {});

export const visibilityAmazonConnectServiceWorkspacesApiSchema: EnumSchema<VisibilityAmazonConnectServiceWorkspacesApi> =
  s.enumOf<VisibilityAmazonConnectServiceWorkspacesApi>(VisibilityAmazonConnectServiceWorkspacesApi);
