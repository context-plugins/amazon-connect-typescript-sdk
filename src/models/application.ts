import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeApplicationSchema, type TypeApplication } from "./type-application.js";

export type Application = {
  /** Namespace of the application that you want to give access to. */
  namespace?: string;
  /**
   * The permissions that the agent is granted on the application. For third-party applications,
   * only the ACCESS permission is supported. For MCP Servers, the permissions are tool Identifiers
   * accepted by MCP Server.
   */
  applicationPermissions?: string[];
  /** Type of Application. */
  type?: TypeApplication;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSchema: Schema<Application> = s.object<Application>(
  {
    namespace: s.optional(s.string()),
    applicationPermissions: s.optional(s.array(s.string())),
    type: s.optional(s.lazy(() => typeApplicationSchema)),
    _keysMap: {
      namespace: "Namespace",
      applicationPermissions: "ApplicationPermissions",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
