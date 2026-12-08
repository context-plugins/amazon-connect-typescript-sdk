import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ApplicationTypeListApplications = {
  Standard: "STANDARD",
  Service: "SERVICE",
  McpServer: "MCP_SERVER",
  A2AServer: "A2A_SERVER",
} as const;
export type ApplicationTypeListApplications =
  | (typeof ApplicationTypeListApplications)[keyof typeof ApplicationTypeListApplications]
  | (string & {});

export const applicationTypeListApplicationsSchema: EnumSchema<ApplicationTypeListApplications> =
  s.enumOf<ApplicationTypeListApplications>(ApplicationTypeListApplications);
