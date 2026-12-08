import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of application. */
export const ApplicationType = {
  Standard: "STANDARD",
  Service: "SERVICE",
  McpServer: "MCP_SERVER",
  A2AServer: "A2A_SERVER",
} as const;
export type ApplicationType = (typeof ApplicationType)[keyof typeof ApplicationType] | (string & {});

export const applicationTypeSchema: EnumSchema<ApplicationType> = s.enumOf<ApplicationType>(ApplicationType);
